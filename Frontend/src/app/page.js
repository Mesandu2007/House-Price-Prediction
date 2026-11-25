
"use client";

import { useState } from "react";
import { Home, Loader2, DollarSign } from "lucide-react";
import { predictHousePrice } from "@/services/predictionService";

export default function HomePage() {
  const [formData, setFormData] = useState({
    grade: "",
    sqft_living: "",
    lat: "",
    long: "",
    sqft_living15: "",
    waterfront: 0,
    yr_built: "",
    sqft_lot: "",
    zipcode: "",
    sqft_lot15: "",
    view: 0,
    bathrooms: "",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePredict = async (e) => {
    e.preventDefault();

    setLoading(true);
    setPrediction(null);
    setError("");

    try {
      const payload = Object.fromEntries(
        Object.entries(formData).map(([key, value]) => [
          key,
          Number(value),
        ])
      );

      const response = await predictHousePrice(payload);

      setPrediction(response.predicted_price);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to predict the house price. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <Home size={32} className="text-blue-600" />

            <h1 className="text-3xl font-bold text-slate-900">
              King County House Price Prediction
            </h1>
          </div>

          <p className="mt-2 text-slate-600">
            Enter property details to estimate its market value.
          </p>
        </header>

        {/* Prediction Form */}
        <form
          onSubmit={handlePredict}
          className="rounded-2xl bg-white p-8 shadow-sm"
        >
          <h2 className="mb-6 text-xl font-semibold text-slate-800">
            Property Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[
              ["grade", "House Grade"],
              ["sqft_living", "Living Area (sqft)"],
              ["lat", "Latitude"],
              ["long", "Longitude"],
              ["sqft_living15", "Nearby Living Area (sqft)"],
              ["yr_built", "Year Built"],
              ["sqft_lot", "Lot Area (sqft)"],
              ["zipcode", "Zip Code"],
              ["sqft_lot15", "Nearby Lot Area (sqft)"],
              ["bathrooms", "Bathrooms"],
            ].map(([name, label]) => (
              <div key={name}>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  {label}
                </label>

                <input
                  type="number"
                  step="any"
                  name={name}
                  value={formData[name]}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-black placeholder:text-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </div>
            ))}

            {/* Waterfront */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Waterfront
              </label>

              <select
                name="waterfront"
                value={formData.waterfront}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-black"
              >
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>

            {/* View Rating */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                View Rating
              </label>

              <select
                name="view"
                value={formData.view}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-black"
              >
                {[0, 1, 2, 3, 4].map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Predict Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Predicting...
              </>
            ) : (
              "Predict House Price"
            )}
          </button>
        </form>

        {/* Prediction Result */}
        {prediction !== null && (
          <div className="mt-6 rounded-2xl border border-green-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-2 text-green-700">
              <DollarSign size={24} />

              <h2 className="text-xl font-semibold">
                Predicted House Price
              </h2>
            </div>

            <p className="mt-3 text-4xl font-bold text-slate-900">
              ${prediction.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

      </div>
    </main>
  );
}
