type UserProfile = {
  _id: string;
  name: string;
  email: string;
  tel: string;
  role: string;
  createdAt: string;
  __v: number;
};

type UserProfileResponse = {
  success: boolean;
  data: UserProfile;
};

const profileEndpoints = [
  "https://a08-venue-explorer-backend.vercel.app/api/v1/auth/me",
  "https://a08-venue-explorer-backend-2.vercel.app/api/v1/auth/me",
  "https://a08-venue-explorer-backend-3.vercel.app/api/v1/auth/me",
];

export default async function getUserProfile(
  token: string,
): Promise<UserProfileResponse> {
  for (const endpoint of profileEndpoints) {
    try {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        continue;
      }

      return (await response.json()) as UserProfileResponse;
    } catch {
      continue;
    }
  }

  throw new Error("Unable to fetch the user profile");
}
