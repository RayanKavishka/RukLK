import { decode } from "base64-arraybuffer";
import { supabase } from "../config/supabase";
import { readAsStringAsync } from "expo-file-system/legacy";

export const getPublicImageUrl = async (image: string, uid: string) => {

    const imageBase64 = await readAsStringAsync(image, {
        encoding: "base64",
    });

    const filePath = `RukLK_images/${uid}/${Date.now()}.jpg`;

    const { error } = await supabase.storage
        .from("ruklk-images")
        .upload(filePath, decode(imageBase64), {
            contentType: "image/jpeg",
            upsert: false,
        });

    if (error) {
        throw error;
    }

    const { data } = supabase.storage.from("ruklk-images").getPublicUrl(filePath);

    return data.publicUrl;
};
