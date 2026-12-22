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
      // Only a harmless hint from the register form ("buy" | "sell").
      // The real role is decided on the server in the hook below.
      accountType: {
        type: "string",
        required: false,
        input: true,
        returned: false,
      },
      // NEVER settable by the client (sign-up or update-user)
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: false,
      },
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
      // normal profile fields
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
    },
  },

  databaseHooks: {
    user: {
      create: {
        // Nobody can register as admin. Only "user" or "seller" are possible.
        before: async (user) => {
          const wantsToSell =
            (user as { accountType?: string }).accountType === "sell";
          return {
            data: {
              ...user,
              role: wantsToSell ? "seller" : "user",
              sellerStatus: wantsToSell ? "pending" : undefined,
              isBanned: false,
              accountType: undefined, // hint only, not meant to be stored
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
