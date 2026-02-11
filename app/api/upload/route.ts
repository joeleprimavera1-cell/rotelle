import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

// Check if Cloudinary is configured (all values must be non-empty)
const isCloudinaryConfigured =
  process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
  process.env.CLOUDINARY_API_KEY?.trim() &&
  process.env.CLOUDINARY_API_SECRET?.trim() &&
  process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name' &&
  process.env.CLOUDINARY_API_KEY !== 'your_api_key';

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Nessun file caricato" }, { status: 400 });
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "Il file supera i 5MB" },
        { status: 400 }
      );
    }

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Tipo di file non supportato. Usa: JPEG, PNG, WebP" },
        { status: 400 }
      );
    }

    // DEVELOPMENT MODE: Always use mock for now (Cloudinary not ready)
    console.log("⚠️  Using mock upload (development mode)");

    // Convert file to base64 for mock preview
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString('base64');
    const mockUrl = `data:${file.type};base64,${base64}`;

    return NextResponse.json({
      url: mockUrl,
      publicId: `mock-${Date.now()}`,
      width: 800,
      height: 600,
    });

    // PRODUCTION MODE: Use Cloudinary (commented out for now)
    /*
    if (!isCloudinaryConfigured) {
      return NextResponse.json(
        { error: "Cloudinary non configurato" },
        { status: 500 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadPromise = new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          resource_type: "image",
          folder: "rotella-products",
          transformation: [
            { width: 800, height: 600, crop: "limit", quality: "auto:good" },
            { quality: "auto:best" },
          ],
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(buffer);
    });

    const result = await uploadPromise as any;

    return NextResponse.json({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
    });
    */
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Errore durante l'upload dell'immagine" },
      { status: 500 }
    );
  }
}
