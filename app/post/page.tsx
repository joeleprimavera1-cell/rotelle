"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { CATEGORIES, SUBCATEGORIES, BRANDS, ITALIAN_REGIONS, MOCK_PRODUCTS } from "@/lib/constants";
import { Product } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";

const CONDITIONS = ["Nuovo", "Come nuovo", "Ottimo stato", "Usato"] as const;
const LEVELS = ["Principiante", "Intermedio", "Avanzato", "Professionista"] as const;

type FormData = {
  category: string;
  subcategory: string;
  title: string;
  description: string;
  price: string;
  condition: string;
  negotiable: boolean;
  isGift: boolean;
  location: string;
  region: string;
  province: string;
  brand: string;
  size: string;
  level: string;
  yearPurchased: string;
  kmDriven: string;
  youtubeUrl: string;
  images: string[];
};

const INITIAL_FORM: FormData = {
  category: "",
  subcategory: "",
  title: "",
  description: "",
  price: "",
  condition: "",
  negotiable: false,
  isGift: false,
  location: "",
  region: "",
  province: "",
  brand: "",
  size: "",
  level: "",
  yearPurchased: "",
  kmDriven: "",
  youtubeUrl: "",
  images: [],
};

export default function PostAd() {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [loading, isAuthenticated, router]);

  useEffect(() => {
    const saved = localStorage.getItem("adDraft");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setFormData(parsed);
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    if (step > 1) {
      localStorage.setItem("adDraft", JSON.stringify(formData));
    }
  }, [formData, step]);

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (currentStep === 1) {
      if (!formData.category) newErrors.category = "Seleziona una categoria";
      if (!formData.subcategory) newErrors.subcategory = "Seleziona una sottocategoria";
    }

    if (currentStep === 2) {
      if (!formData.title.trim()) {
        newErrors.title = "Il titolo è obbligatorio";
      } else if (formData.title.length < 10) {
        newErrors.title = "Il titolo deve essere almeno 10 caratteri";
      } else if (formData.title.length > 50) {
        newErrors.title = "Il titolo massimo 50 caratteri";
      }

      if (!formData.description.trim()) {
        newErrors.description = "La descrizione è obbligatoria";
      } else if (formData.description.length < 30) {
        newErrors.description = "La descrizione deve essere almeno 30 caratteri";
      } else if (formData.description.length > 2000) {
        newErrors.description = "La descrizione massimo 2000 caratteri";
      }

      if (!formData.condition) newErrors.condition = "Seleziona la condizione";

      if (!formData.isGift && !formData.price) {
        newErrors.price = "Inserisci il prezzo";
      } else if (!formData.isGift && parseFloat(formData.price) <= 0) {
        newErrors.price = "Il prezzo deve essere maggiore di 0";
      }

      if (!formData.location.trim()) newErrors.location = "Inserisci la località";
      if (!formData.region) newErrors.region = "Seleziona la regione";
      if (!formData.province) newErrors.province = "Seleziona la provincia";
    }

    if (currentStep === 3) {
      if (formData.images.length === 0) {
        newErrors.images = "Aggiungi almeno una foto";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Scroll to first error
      setTimeout(() => {
        const firstError = document.querySelector('.ring-red-500, .text-red-500');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  };

  const handleBack = () => {
    setStep((s) => s - 1);
  };

  const handleCategorySelect = (categoryId: string) => {
    setFormData((prev) => ({
      ...prev,
      category: categoryId,
      subcategory: "",
    }));
    setErrors((prev) => ({ ...prev, category: "", subcategory: "" }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent) => {
    e.preventDefault();
    const files = e instanceof DragEvent ? e.dataTransfer?.files : (e.target as HTMLInputElement).files;
    
    if (files) {
      const newFiles = Array.from(files).slice(0, 10 - formData.images.length);
      newFiles.forEach((file) => {
        if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setFormData((prev) => ({
              ...prev,
              images: [...prev.images, reader.result as string],
            }));
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const uploadedImages = [];

      for (const base64Image of formData.images) {
        const blob = await fetch(base64Image).then((res) => res.blob());
        const file = new File([blob], "image.jpg", { type: "image/jpeg" });

        const formDataUpload = new FormData();
        formDataUpload.append("file", file);

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: formDataUpload,
        });

        if (!uploadRes.ok) {
          const errorData = await uploadRes.json();
          throw new Error(errorData.error || errorData.message || "Errore nell'upload delle immagini");
        }

        const uploadData = await uploadRes.json();
        uploadedImages.push(uploadData.url);
      }

      const productData = {
        title: formData.title,
        price: formData.isGift ? 0 : parseFloat(formData.price),
        condition: formData.condition,
        category: formData.category,
        subcategory: formData.subcategory || null,
        brand: formData.brand || null,
        size: formData.size || null,
        level: formData.level || null,
        yearPurchased: formData.yearPurchased ? parseInt(formData.yearPurchased) : null,
        kmDriven: formData.kmDriven ? parseInt(formData.kmDriven) : null,
        youtubeUrl: formData.youtubeUrl || null,
        location: `${formData.province}, ${formData.region}`,
        description: formData.description,
        shippingAvailable: true,
        negotiable: formData.negotiable,
        isGift: formData.isGift,
        images: uploadedImages, // Array of URLs
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || errorData.message || "Errore nella creazione dell'annuncio");
      }

      const data = await res.json();

      localStorage.removeItem("adDraft");
      router.push(`/product/${data.id}`);
    } catch (error) {
      console.error("Error creating product:", error);
      alert(error instanceof Error ? error.message : "Si è verificato un errore");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12 text-center space-y-2">
          <h1 className="text-4xl font-black">Vendi su Rotella.com</h1>
          <p className="text-muted-foreground">
            Pochi passi per raggiungere migliaia di appassionati
          </p>
        </div>

        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-border -z-10"></div>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`size-12 rounded-full flex items-center justify-center font-black text-sm ${
                step >= i
                  ? "bg-primary text-white"
                  : "bg-card text-muted-foreground border-2 border-border"
              }`}
            >
              {i < step ? "✓" : i}
            </div>
          ))}
        </div>

        <div className="bg-card rounded-3xl p-6 lg:p-12 shadow-xl border border-border">
          {step === 1 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-black">Cosa vuoi vendere?</h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all group ${
                      formData.category === cat.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary bg-muted/50"
                    }`}
                  >
                    <span className="material-symbols-outlined text-3xl text-muted-foreground group-hover:text-primary transition-colors">
                      {cat.icon}
                    </span>
                    <span className="text-sm font-bold">{cat.name}</span>
                  </button>
                ))}
              </div>

              {formData.category && SUBCATEGORIES[formData.category] && (
                <div className="space-y-4 pt-4 border-t border-border">
                  <label className="text-sm font-black uppercase text-muted-foreground tracking-widest">
                    Sottocategoria
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SUBCATEGORIES[formData.category].map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, subcategory: sub.id }));
                          setErrors((prev) => ({ ...prev, subcategory: "" }));
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                          formData.subcategory === sub.id
                            ? "bg-primary text-white"
                            : "bg-muted hover:bg-muted/80"
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {(errors.category || errors.subcategory) && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
                  <span className="material-symbols-outlined text-red-600 text-xl">error</span>
                  <div className="flex-1">
                    <p className="font-bold text-red-900 dark:text-red-200 mb-1">
                      Seleziona categoria e sottocategoria
                    </p>
                    <p className="text-sm text-red-700 dark:text-red-300">
                      {errors.category && "Seleziona prima una categoria principale"}
                      {errors.subcategory && !errors.category && "Seleziona una sottocategoria"}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-6">
                <button
                  onClick={handleNext}
                  className="bg-primary text-white px-10 py-4 rounded-xl font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Continua
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-black">Dettagli Articolo</h2>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-black uppercase text-muted-foreground tracking-widest">
                    Titolo Annuncio <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, title: e.target.value.slice(0, 50) }));
                      setErrors((prev) => ({ ...prev, title: "" }));
                    }}
                    placeholder="es. Pattini Edea Chorus Taglia 39"
                    className={`w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 ${
                      errors.title ? "ring-2 ring-red-500" : ""
                    }`}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Minimo 10 caratteri</span>
                    <span>{formData.title.length}/50</span>
                  </div>
                  {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black uppercase text-muted-foreground tracking-widest">
                    Descrizione <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={6}
                    value={formData.description}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, description: e.target.value.slice(0, 2000) }));
                      setErrors((prev) => ({ ...prev, description: "" }));
                    }}
                    placeholder="Descrivi lo stato, eventuali difetti, storia dell'articolo..."
                    className={`w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 ${
                      errors.description ? "ring-2 ring-red-500" : ""
                    }`}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Minimo 30 caratteri</span>
                    <span>{formData.description.length}/2000</span>
                  </div>
                  {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black uppercase text-muted-foreground tracking-widest">
                    Condizione <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.condition}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, condition: e.target.value }));
                      setErrors((prev) => ({ ...prev, condition: "" }));
                    }}
                    className={`w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 ${
                      errors.condition ? "ring-2 ring-red-500" : ""
                    }`}
                  >
                    <option value="">Seleziona condizione</option>
                    {CONDITIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.condition && <p className="text-red-500 text-sm">{errors.condition}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black uppercase text-muted-foreground tracking-widest">
                    Prezzo (&euro;) <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="number"
                      value={formData.isGift ? "" : formData.price}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, price: e.target.value }));
                        setErrors((prev) => ({ ...prev, price: "" }));
                      }}
                      placeholder="0.00"
                      disabled={formData.isGift}
                      min="0"
                      step="0.01"
                      className={`flex-1 bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 disabled:opacity-50 ${
                        errors.price && !formData.isGift ? "ring-2 ring-red-500" : ""
                      }`}
                    />
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.isGift}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, isGift: e.target.checked, price: "" }));
                          setErrors((prev) => ({ ...prev, price: "" }));
                        }}
                        className="w-5 h-5 rounded"
                      />
                      <span className="text-sm font-bold">Regalo</span>
                    </label>
                  </div>
                  {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}
                </div>

                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.negotiable}
                      onChange={(e) => setFormData((prev) => ({ ...prev, negotiable: e.target.checked }))}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-sm font-bold">Prezzo trattabile</span>
                  </label>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-black uppercase text-muted-foreground tracking-widest">
                    Località <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    <select
                      value={formData.region}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, region: e.target.value, province: "" }));
                        setErrors((prev) => ({ ...prev, region: "", province: "" }));
                      }}
                      className={`bg-muted border-none rounded-xl py-4 px-4 focus:ring-2 focus:ring-primary/20 ${
                        errors.region ? "ring-2 ring-red-500" : ""
                      }`}
                    >
                      <option value="">Regione</option>
                      {Object.keys(ITALIAN_REGIONS).map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <select
                      value={formData.province}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, province: e.target.value }));
                        setErrors((prev) => ({ ...prev, province: "" }));
                      }}
                      disabled={!formData.region}
                      className={`bg-muted border-none rounded-xl py-4 px-4 focus:ring-2 focus:ring-primary/20 disabled:opacity-50 ${
                        errors.province ? "ring-2 ring-red-500" : ""
                      }`}
                    >
                      <option value="">Provincia</option>
                      {formData.region &&
                        ITALIAN_REGIONS[formData.region].map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                    </select>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, location: e.target.value }));
                        setErrors((prev) => ({ ...prev, location: "" }));
                      }}
                      placeholder="Città"
                      className={`bg-muted border-none rounded-xl py-4 px-4 focus:ring-2 focus:ring-primary/20 ${
                        errors.location ? "ring-2 ring-red-500" : ""
                      }`}
                    />
                  </div>
                  {(errors.region || errors.province || errors.location) && (
                    <p className="text-red-500 text-sm">{errors.region || errors.province || errors.location}</p>
                  )}
                </div>

                <div className="pt-6 border-t border-border space-y-6">
                  <h3 className="text-lg font-bold">Dettagli aggiuntivi (opzionali)</h3>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Taglia</label>
                      <input
                        type="text"
                        value={formData.size}
                        onChange={(e) => setFormData((prev) => ({ ...prev, size: e.target.value }))}
                        placeholder="es. 39"
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Marca</label>
                      <select
                        value={formData.brand}
                        onChange={(e) => setFormData((prev) => ({ ...prev, brand: e.target.value }))}
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">Seleziona marca</option>
                        {BRANDS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Livello</label>
                      <select
                        value={formData.level}
                        onChange={(e) => setFormData((prev) => ({ ...prev, level: e.target.value }))}
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">Seleziona livello</option>
                        {LEVELS.map((l) => (
                          <option key={l} value={l}>
                            {l}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Anno acquisto</label>
                      <input
                        type="number"
                        value={formData.yearPurchased}
                        onChange={(e) => setFormData((prev) => ({ ...prev, yearPurchased: e.target.value }))}
                        placeholder="es. 2023"
                        min="2000"
                        max={new Date().getFullYear()}
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">Km percorsi</label>
                      <input
                        type="number"
                        value={formData.kmDriven}
                        onChange={(e) => setFormData((prev) => ({ ...prev, kmDriven: e.target.value }))}
                        placeholder="es. 500"
                        min="0"
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-muted-foreground">URL YouTube</label>
                      <input
                        type="url"
                        value={formData.youtubeUrl}
                        onChange={(e) => setFormData((prev) => ({ ...prev, youtubeUrl: e.target.value }))}
                        placeholder="https://youtube.com/watch?v=..."
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>
                </div>

                {Object.keys(errors).length > 0 && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
                    <span className="material-symbols-outlined text-red-600 text-xl">error</span>
                    <div className="flex-1">
                      <p className="font-bold text-red-900 dark:text-red-200 mb-1">
                        Compila tutti i campi obbligatori
                      </p>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        Controlla i campi evidenziati in rosso sopra
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleBack}
                    className="text-muted-foreground font-bold hover:text-foreground transition-colors"
                  >
                    Indietro
                  </button>
                  <button
                    onClick={handleNext}
                    className="bg-primary text-white px-10 py-4 rounded-xl font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                  >
                    Continua
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-black">Foto</h2>
              
              <div className="space-y-4">
                <div
                  className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                    dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary bg-muted/30"
                  }`}
                  onDragEnter={() => setDragActive(true)}
                  onDragLeave={() => setDragActive(false)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    setDragActive(false);
                    handleImageUpload(e);
                  }}
                >
                  <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                    cloud_upload
                  </span>
                  <p className="font-bold mb-2">Trascina le foto qui</p>
                  <p className="text-sm text-muted-foreground mb-4">oppure</p>
                  <label className="inline-block bg-primary text-white px-6 py-3 rounded-xl font-bold cursor-pointer hover:bg-primary/90 transition-colors">
                    Scegli file
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-xs text-muted-foreground mt-4">
                    Max 10 foto • JPEG, PNG, WebP • Max 5MB per foto
                  </p>
                </div>

                {formData.images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-square rounded-xl overflow-hidden group">
                        <img src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          onClick={() => removeImage(idx)}
                          className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                        {idx === 0 && (
                          <div className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded font-bold">
                            Principale
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {errors.images && (
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 flex items-start gap-3">
                    <span className="material-symbols-outlined text-red-600 text-xl">error</span>
                    <div className="flex-1">
                      <p className="font-bold text-red-900 dark:text-red-200 mb-1">
                        Aggiungi almeno una foto
                      </p>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        Le foto aiutano i compratori a vedere il tuo articolo
                      </p>
                    </div>
                  </div>
                )}

                {formData.youtubeUrl && getYouTubeId(formData.youtubeUrl) && (
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Anteprima Video</label>
                    <div className="aspect-video rounded-xl overflow-hidden">
                      <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${getYouTubeId(formData.youtubeUrl)}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6">
                  <button
                    onClick={handleBack}
                    className="text-muted-foreground font-bold hover:text-foreground transition-colors"
                  >
                    Indietro
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={formData.images.length === 0}
                    className="bg-primary text-white px-10 py-4 rounded-xl font-black shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Anteprima
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-black">Anteprima Annuncio</h2>
              
              <div className="bg-muted/30 rounded-2xl p-6 space-y-6">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <img src={formData.images[0]} alt={formData.title} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-black">{formData.title}</h3>
                      <p className="text-3xl font-black text-primary mt-2">
                        {formData.isGift ? "Regalo" : `€${parseFloat(formData.price).toFixed(2)}`}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      formData.condition === "Nuovo" ? "bg-green-100 text-green-700" :
                      formData.condition === "Come nuovo" ? "bg-primary/10 text-primary" :
                      formData.condition === "Ottimo stato" ? "bg-amber-100 text-amber-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {formData.condition}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    Categoria: {CATEGORIES.find((c) => c.id === formData.category)?.name}
                    {formData.subcategory && ` • ${SUBCATEGORIES[formData.category]?.find((s) => s.id === formData.subcategory)?.name}`}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {formData.size && <span className="px-3 py-1 bg-card rounded-full text-sm">Taglia {formData.size}</span>}
                    {formData.brand && <span className="px-3 py-1 bg-card rounded-full text-sm">{formData.brand}</span>}
                    {formData.level && <span className="px-3 py-1 bg-card rounded-full text-sm">{formData.level}</span>}
                    {formData.yearPurchased && <span className="px-3 py-1 bg-card rounded-full text-sm">{formData.yearPurchased}</span>}
                    {formData.kmDriven && <span className="px-3 py-1 bg-card rounded-full text-sm">{formData.kmDriven} km</span>}
                  </div>

                  <div className="pt-4 border-t border-border">
                    <p className="text-muted-foreground whitespace-pre-wrap">{formData.description}</p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="material-symbols-outlined">location_on</span>
                    <span>{formData.location}, {formData.province}</span>
                  </div>

                  {formData.negotiable && (
                    <p className="text-sm font-bold text-primary">💬 Prezzo trattabile</p>
                  )}

                  {formData.isGift && (
                    <p className="text-sm font-bold text-green-600">🎁 Offerto in regalo</p>
                  )}

                  {formData.images.length > 1 && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm font-bold mb-2">Altre foto ({formData.images.length - 1})</p>
                      <div className="grid grid-cols-4 gap-2">
                        {formData.images.slice(1, 5).map((img, idx) => (
                          <img key={idx} src={img} alt={`Foto ${idx + 2}`} className="aspect-square rounded-lg object-cover" />
                        ))}
                      </div>
                    </div>
                  )}

                  {formData.youtubeUrl && getYouTubeId(formData.youtubeUrl) && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-sm font-bold mb-2">Video</p>
                      <div className="aspect-video rounded-xl overflow-hidden">
                        <iframe
                          width="100%"
                          height="100%"
                          src={`https://www.youtube.com/embed/${getYouTubeId(formData.youtubeUrl)}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <button
                  onClick={handleBack}
                  className="text-muted-foreground font-bold hover:text-foreground transition-colors"
                >
                  Modifica
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-primary text-white px-10 py-4 rounded-xl font-black shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Pubblicazione in corso..." : "Pubblica Annuncio"}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
