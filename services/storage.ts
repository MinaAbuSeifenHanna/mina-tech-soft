import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import { storage, db } from "@/lib/firebase";

export async function uploadSubmissionFile(file: File, userId: string, taskId: string): Promise<string> {
  const fileRef = ref(storage, `submissions/${taskId}/${userId}_${file.name}`);
  
  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(fileRef, file);
    
    uploadTask.on(
      "state_changed",
      (snapshot) => {
        // Optional: track progress here
      },
      (error) => {
        reject(error);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(downloadURL);
      }
    );
  });
}

export async function submitTask(data: {
  userId: string;
  taskId: string;
  fileUrl?: string;
  textAnswer?: string;
}) {
  const docRef = await addDoc(collection(db, "submissions"), {
    ...data,
    createdAt: new Date().toISOString()
  });
  return docRef.id;
}
