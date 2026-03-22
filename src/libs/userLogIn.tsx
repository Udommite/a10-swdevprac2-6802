type UserLoginResponse = {
  success: boolean;
  id: string;
  _id: string;
  name: string;
  email: string;
  token: string;
};

const loginEndpoints = [
  "https://a08-venue-explorer-backend.vercel.app/api/v1/auth/login",
  "https://a08-venue-explorer-backend-2.vercel.app/api/v1/auth/login",
  "https://a08-venue-explorer-backend-3.vercel.app/api/v1/auth/login",
];

export default async function userLogIn(
  userEmail: string,
  userPassword: string,
): Promise<UserLoginResponse> {
  for (const endpoint of loginEndpoints) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userEmail,
          password: userPassword,
        }),
      });

      if (!response.ok) {
        continue;
      }

      const loginJson = (await response.json()) as Omit<UserLoginResponse, "id">;

      return {
        ...loginJson,
        id: loginJson._id,
      };
    } catch {
      continue;
    }
  }

  throw new Error("Unable to log in with the provided credentials");
}
