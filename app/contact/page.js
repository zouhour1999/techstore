
"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object().shape({
  name: yup.string().required("Nom requis").min(4, "Minimum 4 caractères"),
  email: yup.string().required("Email requis").email("Email invalide"),
  telephone: yup
    .string()
    .required("Téléphone requis")
    .matches(/^\d{8}$/, "Doit contenir exactement 8 chiffres"),
  message: yup.string().required("Message requis").max(30, "Maximum 30 caractères"),
});

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Formulaire soumis :", data);
    alert("Formulaire envoyé !");
  };

  return (
    <div className="max-w-6xl mx-auto my-10 p-4 grid md:grid-cols-2 gap-8">
      {/* Colonne 1 : Formulaire */}
      <div className="bg-white p-6 shadow rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Contactez-nous</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block mb-1">Nom</label>
            <input
              {...register("name")}
              className="w-full border px-3 py-2 rounded"
              placeholder="Votre nom"
            />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block mb-1">Email</label>
            <input
              {...register("email")}
              className="w-full border px-3 py-2 rounded"
              placeholder="exemple@mail.com"
            />
            {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block mb-1">Téléphone</label>
            <input
              {...register("telephone")}
              className="w-full border px-3 py-2 rounded"
              placeholder="votre num"
            />
            {errors.telephone && <p className="text-red-500">{errors.telephone.message}</p>}
          </div>

          <div>
            <label className="block mb-1">Message</label>
            <textarea
              {...register("message")}
              className="w-full border px-3 py-2 rounded"
              placeholder="Votre message"
            />
            {errors.message && <p className="text-red-500">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Envoyer
          </button>
        </form>
      </div>

      {/* Colonne 2 : Informations fictives */}
      <div className="bg-gray-100 p-6 rounded-lg flex flex-col justify-center">
        <h3 className="text-xl font-semibold mb-4">Informations de contact</h3>
        <p>Email: contact@techstore.com</p>
        <p>Téléphone: +216 94 912 259 </p>
        <p>Adresse: 123 Rue High-Tech, Tunis, Tunisie</p>
        <p>Horaires: Lun-Ven 9h-18h</p>
      </div>
    </div>
  );
}
