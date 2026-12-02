import 'dotenv/config';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

async function testCloudinary() {
  try {
    console.log("Testing Cloudinary connection for cloud:", process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
    const result = await cloudinary.api.ping();
    console.log("Cloudinary ping status:", result.status);
    
    // Check usage or sample resources
    const res = await cloudinary.api.resources({ max_results: 5 });
    console.log("Connected successfully! Current resources count:", res.resources.length);
    if (res.resources.length > 0) {
      console.log("Sample resource public_ids:", res.resources.map(r => r.public_id));
    }
  } catch (error) {
    console.error("Cloudinary connection failed:", error);
  }
}

testCloudinary();
