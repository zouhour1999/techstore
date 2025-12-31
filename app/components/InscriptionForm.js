'use client';

import { useState } from 'react';

export default function InscriptionForm() {
  const [formData, setFormData] = useState({
    nom: '',
    cin: '',
    email: '',
    motDePasse: '',
    confirmation: '',
    accepteConditions: false
  });

  const [erreurs, setErreurs] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    // Validation du nom (min 5 caractères)
    if (formData.nom.trim().length < 5) {
      nouvellesErreurs.nom = 'Le nom doit contenir au moins 5 caractères';
    }

    // Validation du CIN (8 chiffres)
    if (!/^\d{8}$/.test(formData.cin)) {
      nouvellesErreurs.cin = 'Le CIN doit contenir exactement 8 chiffres';
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      nouvellesErreurs.email = 'Veuillez entrer un email valide';
    }

    // Validation du mot de passe (min 6 caractères)
    if (formData.motDePasse.length < 6) {
      nouvellesErreurs.motDePasse = 'Le mot de passe doit contenir au moins 6 caractères';
    }

    // Validation de la confirmation
    if (formData.motDePasse !== formData.confirmation) {
      nouvellesErreurs.confirmation = 'Les mots de passe ne correspondent pas';
    }

    // Validation de la case à cocher
    if (!formData.accepteConditions) {
      nouvellesErreurs.accepteConditions = 'Vous devez accepter les conditions';
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validerFormulaire()) {
      alert('Inscription réussie !');
      // Réinitialiser le formulaire
      setFormData({
        nom: '',
        cin: '',
        email: '',
        motDePasse: '',
        confirmation: '',
        accepteConditions: false
      });
      setErreurs({});
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Inscription
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Champ Nom */}
        <div>
          <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
            Nom complet *
          </label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              erreurs.nom ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Entrez votre nom"
          />
          {erreurs.nom && (
            <p className="text-red-500 text-xs mt-1">{erreurs.nom}</p>
          )}
        </div>

        {/* Champ CIN */}
        <div>
          <label htmlFor="cin" className="block text-sm font-medium text-gray-700 mb-1">
            CIN *
          </label>
          <input
            type="text"
            id="cin"
            name="cin"
            value={formData.cin}
            onChange={handleChange}
            maxLength="8"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              erreurs.cin ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="12345678"
          />
          {erreurs.cin && (
            <p className="text-red-500 text-xs mt-1">{erreurs.cin}</p>
          )}
        </div>

        {/* Champ Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              erreurs.email ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="exemple@email.com"
          />
          {erreurs.email && (
            <p className="text-red-500 text-xs mt-1">{erreurs.email}</p>
          )}
        </div>

        {/* Champ Mot de passe */}
        <div>
          <label htmlFor="motDePasse" className="block text-sm font-medium text-gray-700 mb-1">
            Mot de passe *
          </label>
          <input
            type="password"
            id="motDePasse"
            name="motDePasse"
            value={formData.motDePasse}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              erreurs.motDePasse ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="••••••"
          />
          {erreurs.motDePasse && (
            <p className="text-red-500 text-xs mt-1">{erreurs.motDePasse}</p>
          )}
        </div>

        {/* Champ Confirmation */}
        <div>
          <label htmlFor="confirmation" className="block text-sm font-medium text-gray-700 mb-1">
            Confirmer le mot de passe *
          </label>
          <input
            type="password"
            id="confirmation"
            name="confirmation"
            value={formData.confirmation}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              erreurs.confirmation ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="••••••"
          />
          {erreurs.confirmation && (
            <p className="text-red-500 text-xs mt-1">{erreurs.confirmation}</p>
          )}
        </div>

        {/* Case à cocher */}
        <div>
          <label className="flex items-start">
            <input
              type="checkbox"
              name="accepteConditions"
              checked={formData.accepteConditions}
              onChange={handleChange}
              className="mt-1 mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="text-sm text-gray-700">
              J'accepte les conditions d'utilisation *
            </span>
          </label>
          {erreurs.accepteConditions && (
            <p className="text-red-500 text-xs mt-1">{erreurs.accepteConditions}</p>
          )}
        </div>

        {/* Bouton de soumission */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
        >
          S'inscrire
        </button>
      </form>

      <p className="text-xs text-gray-500 text-center mt-4">
        * Champs obligatoires
      </p>
    </div>
  );
}