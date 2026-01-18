import { useEffect } from "react";
import { postWorkintech } from "../services/api";

export default function ApiTest() {
  useEffect(() => {
    postWorkintech({
      name: "Ali",
      role: "Frontend Developer",
    })
      .then((res) => {
        console.log("API SUCCESS:", res);
      })
      .catch((err) => {
        console.error("API ERROR:", err);
      });
  }, []);

  // ❗ EKRANA HİÇBİR ŞEY BASMIYORUZ
  return null;
}