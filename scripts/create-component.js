import dotenv from "dotenv";
dotenv.config({ path: "./.env.local" });

const SPACE_ID = process.env.VITE_STORYBLOK_SPACE_ID;
const TOKEN = process.env.VITE_STORYBLOK_MANAGEMENT_TOKEN;

async function createComponent() {
  try {
    const response = await fetch(
      `https://mapi.storyblok.com/v1/spaces/${SPACE_ID}/components`,
      {
        method: "POST",
        headers: {
          Authorization: TOKEN,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          component: {
            name: "api-content-block",
            display_name: "API Content Block",
            schema: {
              title: {
                type: "text",
                pos: 0,
              },
              description: {
                type: "textarea",
                pos: 1,
              },
            },
            is_nestable: true,
          },
        }),
      }
    );

    const data = await response.json();

    console.log("Component created:");
    console.log(data);

  } catch (error) {
    console.error(error);
  }
}

createComponent();