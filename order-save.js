import { db } from "./firebase-config.js";

import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export async function saveOrder(orderData) {

  try {

    await addDoc(collection(db, "orders"), {
      customer: orderData.customer,
      mode: orderData.mode,
      items: orderData.items,
      total: orderData.total,
      instructions: orderData.instructions,
      createdAt: serverTimestamp()
    });

    console.log("Order saved successfully");

  } catch (error) {

    console.error("Error saving order:", error);

  }

}