import dotenv from "dotenv";
import fs from "fs";

dotenv.config({ path: "./.env.local" });

const SPACE_ID = process.env.VITE_STORYBLOK_SPACE_ID;
const TOKEN = process.env.VITE_STORYBLOK_MANAGEMENT_TOKEN;

const FILE_NAME = "test-image.jpg";

async function uploadAsset() {
  try {
    const signedResponse = await fetch(
      `https://mapi.storyblok.com/v1/spaces/${SPACE_ID}/assets`,
      {
        method: "POST",
        headers: {
          Authorization: TOKEN,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filename: FILE_NAME,
        }),
      }
    );

    const signedData = await signedResponse.json();

    console.log("SIGNED DATA:");
    console.log(signedData);

    if (!signedData.fields) {
      console.log("Upload authorization failed");
      return;
    }

    const formData = new FormData();

    Object.entries(signedData.fields).forEach(([key, value]) => {
      formData.append(key, value);
    });

    // Dynamic path
    const filePath = `./public/${FILE_NAME}`;

    console.log("Reading file:", filePath);

    const fileBuffer = fs.readFileSync(filePath);

    const blob = new Blob([fileBuffer]);

    formData.append("file", blob, FILE_NAME);

    const uploadResponse = await fetch(signedData.post_url, {
      method: "POST",
      body: formData,
    });

    if (uploadResponse.ok) {
      console.log("✅ Image uploaded successfully");
      console.log("Public URL:");
      console.log(signedData.public_url);
    } else {
      console.log("❌ Upload failed");
      console.log(await uploadResponse.text());
    }

  } catch (error) {
    console.error("ERROR:");
    console.error(error);
  }
}

uploadAsset();