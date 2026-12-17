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

  // Optional Google login (only enabled when keys exist)
  socialProviders: process.env.GOOGLE_CLIENT_ID
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      }
    : undefined,

  user: {
    modelName: "users", // matches the "users" collection in the brief
    fields: { image: "profileImage" },
    additionalFields: {
      // `role` is accepted from the form but sanitised in the hook below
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
        // Security: nobody can register as admin. Only "user" or "seller" pass.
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
        // Seller sign-ups also create an auditable application for the admin
        after: async (user) => {
          if ((user as { role?: string }).role !== "seller") return;
          await db.collection("sellerApplications").insertOne({
            userId: user.id,
            businessName:
              (user as { businessName?: string }).businessName ?? "",
            businessDescription: "",
            nidOrDocument: "",
            status: "pending",
            reviewedBy: null,
            reviewedAt: null,
            createdAt: new Date(),
          });
        },
      },
    },
    session: {
      // Banned users cannot start a session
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
    // Issues JWTs + exposes /api/auth/jwks for the Express server (Challenge 3)
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          role: (user as { role?: string }).role,
          sellerStatus: (user as { sellerStatus?: string }).sellerStatus,
        }),
      },
    }),
    nextCookies(), // keep last
  ],
});
