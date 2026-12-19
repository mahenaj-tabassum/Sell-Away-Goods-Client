import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { APIError } from "better-auth/api";
import { ObjectId } from "mongodb";
import { db, mongoClient } from "./mongodb";

export const auth = betterAuth({
  database: mongodbAdapter(db, { client: mongoClient }),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: true,
  },

  socialProviders: process.env.GOOGLE_CLIENT_ID
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      }
    : undefined,

  user: {
    modelName: "users",
    fields: { image: "profileImage" },
    additionalFields: {
      // Accepted from the form, but forced to "user" | "seller" in the hook below
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: true,
      },
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      // never settable by the client
      sellerStatus: { type: "string", required: false, input: false },
      isBanned: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      wishlist: {
        type: "string[]",
        required: false,
        defaultValue: [],
        input: false,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        // Nobody can register as admin. Only "user" or "seller" pass.
        before: async (user) => {
          const wantsToSell = (user as { role?: string }).role === "seller";
          return {
            data: {
              ...user,
              role: wantsToSell ? "seller" : "user",
              sellerStatus: wantsToSell ? "pending" : undefined,
              isBanned: false,
            },
          };
        },
        // NOTE: no "after" hook. The sellerApplications record is created by the
        // Express API (POST /seller-applications) when the seller submits documents.
      },
    },
    session: {
      create: {
        before: async (session) => {
          const u = await db
            .collection("users")
            .findOne({ _id: new ObjectId(session.userId) });
          if (u?.isBanned) {
            throw new APIError("FORBIDDEN", {
              message: "Your account has been banned. Contact support.",
            });
          }
        },
      },
    },
  },

  plugins: [
    jwt({
      jwt: {
        issuer: process.env.BETTER_AUTH_URL,
        audience: process.env.BETTER_AUTH_URL,
        expirationTime: "15m",
        // Keep the payload minimal: role / sellerStatus here would go stale.
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
        }),
      },
    }),
    nextCookies(), // keep last
  ],
});
