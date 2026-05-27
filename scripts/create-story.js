import dotenv from "dotenv";
dotenv.config({ path: "./.env.local" });

const SPACE_ID = process.env.VITE_STORYBLOK_SPACE_ID;
const TOKEN = process.env.VITE_STORYBLOK_MANAGEMENT_TOKEN;

async function createStory() {
  try {
    const response = await fetch(
      `https://mapi.storyblok.com/v1/spaces/${SPACE_ID}/stories`,
      {
        method: "POST",
        headers: {
          Authorization: TOKEN,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          story: {
            name: "API Created Story",
            slug: "api-created-story",
            content: {
              component: "page",
              body: [
                {
                  component: "api-content-block",
                  title: "Storyblok API Test",
                  description:
                    "This story was created using the Management API.",
                },
              ],
            },
          },
        }),
      }
    );

    const data = await response.json();

    console.log("Story created:");
    console.log(data);

  } catch (error) {
    console.error(error);
  }
}

createStory();