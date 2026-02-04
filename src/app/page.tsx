"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, promptTemplates, PromptTemplate } from "@/lib/promptTemplates";

interface GenImage {
  id: string;
  projectId: string | null;
  prompt: string;
  templateId: string | null;
  category: string;
  filename: string;
  resolution: string;
  status: string;
  createdAt: string;
  url?: string;
}

const stats = [
  { label: "Avg. Generation", value: "18s" },
  { label: "Cost Savings", value: "83%" },
  { label: "Templates", value: "20+" },
];

const faqs = [
  {
    q: "Do I need a professional camera?",
    a: "No. Upload a smartphone image or describe your scene and Nano Banana will generate a studio-grade result in seconds.",
  },
  {
    q: "What makes the headshots look consistent?",
    a: "Every headshot template uses calibrated lighting, color, and pose direction to keep teams visually cohesive.",
  },
  {
    q: "Can I use the images commercially?",
    a: "Yes. You own the outputs and can use them for marketing, listings, and client work.",
  },
];

const steps = [
  {
    title: "Pick a category",
    detail: "Choose a use case like headshots, product, or social content.",
  },
  {
    title: "Choose a template",
    detail: "Select a proven layout and lighting recipe.",
  },
  {
    title: "Upload or describe",
    detail: "Add a base photo or write a short description.",
  },
  {
    title: "Generate & download",
    detail: "Get a high-res image in under 30 seconds.",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("headshots");
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);
  const [subject, setSubject] = useState("A confident product manager");
  const [prompt, setPrompt] = useState("");
  const [resolution, setResolution] = useState("2K");
  const [generating, setGenerating] = useState(false);
  const [genResult, setGenResult] = useState<GenImage | null>(null);
  const [genError, setGenError] = useState("");
  const [images, setImages] = useState<GenImage[]>([]);
  const [checkoutError, setCheckoutError] = useState("");
  const [uploadName, setUploadName] = useState<string | null>(null);
  const [supabaseConfigured, setSupabaseConfigured] = useState<boolean | null>(null);

  const selectedCategoryLabel =
    categories.find((cat) => cat.id === selectedCategory)?.name || selectedCategory;

  const catTemplates = useMemo(
    () => promptTemplates.filter((t) => t.category === selectedCategory),
    [selectedCategory]
  );

  useEffect(() => {
    fetch("/api/images")
      .then((res) => res.json())
      .then((data) => setImages(data));

    fetch("/api/supabase/status")
      .then((res) => res.json())
      .then((data) => setSupabaseConfigured(Boolean(data?.configured)))
      .catch(() => setSupabaseConfigured(false));
  }, []);

  useEffect(() => {
    if (!selectedTemplate && catTemplates.length > 0) {
      setSelectedTemplate(catTemplates[0]);
    }
  }, [catTemplates, selectedTemplate]);

  useEffect(() => {
    if (selectedTemplate) {
      setPrompt(selectedTemplate.template);
    }
  }, [selectedTemplate]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    setGenError("");
    setGenResult(null);

    const resolvedPrompt = prompt.replaceAll("{subject}", subject || "the subject");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: resolvedPrompt,
          resolution,
          templateId: selectedTemplate?.id || null,
          category: selectedCategory,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Generation failed");
      }
      const data = await res.json();
      setGenResult(data);
      const refreshed = await fetch("/api/images").then((r) => r.json());
      setImages(refreshed);
    } catch (e: unknown) {
      setGenError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setGenerating(false);
    }
  };

  const handleCheckout = async (plan: "pro" | "payg") => {
    setCheckoutError("");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Stripe checkout unavailable");
      if (data.url) window.location.href = data.url;
    } catch (e: unknown) {
      setCheckoutError(e instanceof Error ? e.message : "Checkout failed");
    }
  };

  return (
    <div className="min-h-screen">
      <header className="relative overflow-hidden">
        <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-[#f2c94c]/40 blur-3xl" />
        <div className="absolute top-10 right-10 h-80 w-80 rounded-full bg-[#0ea5e9]/20 blur-3xl" />
        <div className="absolute -bottom-16 right-40 h-64 w-64 rounded-full bg-[#f15b2a]/20 blur-3xl" />

        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📸</span>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#7a6f60]">AI Photography Studio</p>
              <p className="text-lg font-semibold">Instant Pro Photos</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm text-[#5c5348] md:flex">
            <a href="#studio" className="hover:text-[#191713]">Studio</a>
            <a href="#templates" className="hover:text-[#191713]">Templates</a>
            <a href="#pricing" className="hover:text-[#191713]">Pricing</a>
            <a href="#library" className="hover:text-[#191713]">Library</a>
          </div>
          <button
            className="rounded-full bg-[#f15b2a] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#f15b2a]/30"
            onClick={() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start Free
          </button>
        </nav>

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#e7ddcf] bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6f60]">
              Powered by Nano Banana • Gemini Image
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              The Canva for professional photography — without the wait.
            </h1>
            <p className="mt-4 text-lg text-[#4b443a]">
              Generate headshots, product images, social posts, and real estate staging in seconds. Skip the
              freelancer queue and get studio-ready results instantly.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                className="rounded-full bg-[#191713] px-6 py-3 text-sm font-semibold text-white"
                onClick={() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" })}
              >
                Generate a photo
              </button>
              <button
                className="rounded-full border border-[#191713] px-6 py-3 text-sm font-semibold text-[#191713]"
                onClick={() => document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" })}
              >
                Browse templates
              </button>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-sm text-[#4b443a]">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-[#e7ddcf] bg-white/70 px-4 py-3">
                  <p className="text-lg font-semibold text-[#191713]">{stat.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#7a6f60]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-[#e7ddcf] bg-white/90 p-6 shadow-xl shadow-[#f15b2a]/10">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#7a6f60]">Headshot Preview</p>
                <p className="text-xl font-semibold">Executive Studio</p>
              </div>
              <span className="rounded-full bg-[#f2c94c]/20 px-3 py-1 text-xs font-semibold text-[#8a6a12]">
                2K Output
              </span>
            </div>
            <div className="mt-5 aspect-[4/5] w-full rounded-2xl bg-gradient-to-br from-[#fbe9d1] via-[#f7f2e8] to-[#e9f0ee] p-5">
              <div className="h-full w-full rounded-2xl border border-dashed border-[#d4c5b2] bg-white/60" />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#7a6f60]">
              <span>Studio lighting, soft gray backdrop</span>
              <span>Instant result</span>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16" id="categories">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f60]">Categories</p>
            <h2 className="text-3xl font-semibold">Eight studio-ready photo types</h2>
          </div>
          <p className="max-w-md text-sm text-[#4b443a]">
            Start with headshots and expand to full brand coverage — everything from real estate staging to
            fashion lookbooks.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`group rounded-2xl border px-4 py-5 text-left transition ${
                selectedCategory === cat.id
                  ? "border-[#191713] bg-[#191713] text-white"
                  : "border-[#e7ddcf] bg-white hover:-translate-y-1 hover:shadow-lg"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{cat.emoji}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    selectedCategory === cat.id
                      ? "bg-white/20 text-white"
                      : "bg-[#f2c94c]/30 text-[#7a6f60]"
                  }`}
                >
                  {promptTemplates.filter((t) => t.category === cat.id).length} templates
                </span>
              </div>
              <p className="mt-3 text-lg font-semibold">{cat.name}</p>
              <p className={`mt-2 text-sm ${selectedCategory === cat.id ? "text-white/70" : "text-[#5c5348]"}`}>
                Crafted lighting, framing, and composition baked in.
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-[#fff7eb]" id="studio">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f60]">Studio Workflow</p>
            <h2 className="mt-3 text-3xl font-semibold">Generate a professional photo in four steps</h2>
            <div className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="flex gap-4 rounded-2xl border border-[#e7ddcf] bg-white px-4 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#191713] text-sm font-semibold text-white">
                    0{index + 1}
                  </div>
                  <div>
                    <p className="text-base font-semibold">{step.title}</p>
                    <p className="text-sm text-[#5c5348]">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-[#e7ddcf] bg-white px-5 py-4 text-sm text-[#5c5348]">
              Sub-30 second generation times on average. Your free plan includes three generations per month.
            </div>
          </div>

          <div className="rounded-[32px] border border-[#e7ddcf] bg-white p-6 shadow-xl shadow-[#191713]/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f60]">AI Studio</p>
                <h3 className="text-2xl font-semibold">Create a new photo</h3>
              </div>
              <div className="rounded-full bg-[#f2c94c]/30 px-3 py-1 text-xs font-semibold text-[#7a6f60]">
                {selectedCategoryLabel}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">1. Choose category</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      selectedCategory === cat.id
                        ? "border-[#191713] bg-[#191713] text-white"
                        : "border-[#e7ddcf] bg-white text-[#4b443a] hover:border-[#191713]"
                    }`}
                  >
                    {cat.emoji} {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">2. Pick a template</p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {catTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      selectedTemplate?.id === template.id
                        ? "border-[#191713] bg-[#191713] text-white"
                        : "border-[#e7ddcf] bg-white hover:shadow-md"
                    }`}
                  >
                    <p className="text-sm font-semibold">{template.name}</p>
                    <p className={`mt-1 text-xs ${selectedTemplate?.id === template.id ? "text-white/70" : "text-[#5c5348]"}`}>
                      {template.description}
                    </p>
                    <p className={`mt-2 text-xs ${selectedTemplate?.id === template.id ? "text-white" : "text-[#0f766e]"}`}>
                      {template.avgPrice} / image
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">3. Describe your subject</p>
              <input
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[#e7ddcf] bg-[#fff8ef] px-4 py-2 text-sm"
                placeholder="e.g. Female founder in navy blazer"
              />
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold">4. Add a base image (optional)</p>
              <label className="mt-2 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#d8c7b0] bg-[#fff8ef] px-4 py-3 text-sm text-[#5c5348]">
                <span>{uploadName || "Upload a reference image"}</span>
                <span className="rounded-full bg-[#191713] px-3 py-1 text-xs text-white">Browse</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    setUploadName(file ? file.name : null);
                  }}
                />
              </label>
              <p className="mt-2 text-xs text-[#7a6f60]">Reference images are supported in the full Nano Banana integration.</p>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold">Prompt preview</p>
              <textarea
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                className="mt-2 h-24 w-full resize-none rounded-xl border border-[#e7ddcf] bg-white px-4 py-3 text-xs text-[#5c5348]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <select
                value={resolution}
                onChange={(event) => setResolution(event.target.value)}
                className="rounded-full border border-[#e7ddcf] bg-white px-4 py-2 text-xs font-semibold"
              >
                <option value="1K">1K (fast)</option>
                <option value="2K">2K (standard)</option>
                <option value="4K">4K (premium)</option>
              </select>
              <button
                onClick={handleGenerate}
                disabled={generating || !prompt.trim()}
                className="ml-auto rounded-full bg-[#f15b2a] px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-[#f15b2a]/30 disabled:opacity-60"
              >
                {generating ? "Generating…" : "Generate photo"}
              </button>
            </div>

            {genError && (
              <div className="mt-4 rounded-2xl border border-[#f15b2a]/30 bg-[#f15b2a]/10 px-4 py-3 text-sm text-[#b63f1a]">
                {genError}
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-[#e7ddcf] bg-[#fff8ef] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Latest result</p>
                {genResult && (
                  <a
                    className="text-xs font-semibold text-[#0f766e]"
                    href={`/generated/${genResult.filename}`}
                    download
                  >
                    Download
                  </a>
                )}
              </div>
              <div className="mt-3 aspect-[4/3] w-full rounded-xl border border-dashed border-[#d8c7b0] bg-white/60">
                {genResult && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`/generated/${genResult.filename}`}
                    alt={genResult.prompt}
                    className="h-full w-full rounded-xl object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16" id="templates">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f60]">Template Library</p>
            <h2 className="text-3xl font-semibold">20+ templates ready to deploy</h2>
          </div>
          <p className="max-w-md text-sm text-[#4b443a]">
            Every template comes with lighting, styling, and composition prompts pre-built so you can ship fast.
          </p>
        </div>
        <div className="mt-8 space-y-8">
          {categories.map((cat) => {
            const templates = promptTemplates.filter((t) => t.category === cat.id);
            if (templates.length === 0) return null;
            return (
              <div key={cat.id} className="rounded-3xl border border-[#e7ddcf] bg-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{cat.emoji}</span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.2em] text-[#7a6f60]">{cat.name}</p>
                      <p className="text-lg font-semibold">{templates.length} templates</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedTemplate(templates[0]);
                      document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full border border-[#191713] px-4 py-2 text-xs font-semibold"
                  >
                    Use category
                  </button>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {templates.map((template) => (
                    <div key={template.id} className="rounded-2xl border border-[#e7ddcf] bg-[#fffaf3] p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold">{template.name}</p>
                          <p className="mt-1 text-xs text-[#5c5348]">{template.description}</p>
                        </div>
                        <span className="rounded-full bg-[#0f766e]/10 px-3 py-1 text-xs font-semibold text-[#0f766e]">
                          {template.avgPrice}
                        </span>
                      </div>
                      <p className="mt-3 text-xs text-[#7a6f60]">{template.template}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {template.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-[#e7ddcf] px-2 py-1 text-[10px] text-[#7a6f60]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#191713] text-white" id="pricing">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#f2c94c]">Pricing</p>
              <h2 className="text-3xl font-semibold">Choose the plan that fits your studio</h2>
            </div>
            <p className="max-w-md text-sm text-white/70">
              Freelancer rates can be $45+ per image. We deliver comparable quality starting at $6.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/20 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">Free</p>
              <p className="mt-3 text-3xl font-semibold">$0</p>
              <p className="mt-2 text-sm text-white/70">3 generations per month</p>
              <ul className="mt-6 space-y-2 text-sm text-white/70">
                <li>8 core categories</li>
                <li>20+ templates</li>
                <li>Watermark-free downloads</li>
              </ul>
              <button
                onClick={() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-6 w-full rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#191713]"
              >
                Start free
              </button>
            </div>

            <div className="rounded-3xl border border-[#f2c94c] bg-[#f2c94c]/10 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">Pro</p>
              <p className="mt-3 text-3xl font-semibold">$29</p>
              <p className="mt-2 text-sm text-white/70">Unlimited generations</p>
              <ul className="mt-6 space-y-2 text-sm text-white/80">
                <li>Priority generation queue</li>
                <li>Team headshot presets</li>
                <li>Commercial usage rights</li>
              </ul>
              <button
                onClick={() => handleCheckout("pro")}
                className="mt-6 w-full rounded-full bg-[#f15b2a] px-4 py-2 text-sm font-semibold text-white"
              >
                Upgrade to Pro
              </button>
            </div>

            <div className="rounded-3xl border border-white/20 bg-white/5 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/60">Pay As You Go</p>
              <p className="mt-3 text-3xl font-semibold">$8</p>
              <p className="mt-2 text-sm text-white/70">Per professional image</p>
              <ul className="mt-6 space-y-2 text-sm text-white/70">
                <li>Perfect for one-off campaigns</li>
                <li>High-res downloads</li>
                <li>Batch export packs</li>
              </ul>
              <button
                onClick={() => handleCheckout("payg")}
                className="mt-6 w-full rounded-full border border-white px-4 py-2 text-sm font-semibold text-white"
              >
                Buy a pack
              </button>
            </div>
          </div>

          {checkoutError && (
            <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white/80">
              {checkoutError}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16" id="library">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f60]">Library</p>
            <h2 className="text-3xl font-semibold">Recent generations</h2>
          </div>
          <p className="max-w-md text-sm text-[#4b443a]">
            Download, approve, and reuse your outputs. Connect Supabase to sync history across devices.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {images.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-[#e7ddcf] bg-white p-6 text-sm text-[#7a6f60]">
              No generations yet — create your first photo in the studio.
            </div>
          ) : (
            images.slice(-8).reverse().map((img) => (
              <div key={img.id} className="rounded-2xl border border-[#e7ddcf] bg-white p-3">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#f7f2e8]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/generated/${img.filename}`} alt={img.prompt} className="h-full w-full object-cover" />
                </div>
                <p className="mt-3 max-h-10 overflow-hidden text-xs text-[#5c5348]">{img.prompt}</p>
                <a
                  href={`/generated/${img.filename}`}
                  download
                  className="mt-2 inline-flex text-xs font-semibold text-[#0f766e]"
                >
                  Download
                </a>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="bg-[#fff7eb]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a6f60]">FAQs</p>
              <h2 className="text-3xl font-semibold">Everything you need to launch</h2>
            </div>
            <p className="max-w-md text-sm text-[#4b443a]">We designed the workflow to feel as intuitive as Canva.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-[#e7ddcf] bg-white p-5">
                <p className="text-sm font-semibold">{faq.q}</p>
                <p className="mt-2 text-sm text-[#5c5348]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e7ddcf]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-xs text-[#7a6f60]">
          <div>
            <p className="font-semibold text-[#191713]">AI Photography Studio</p>
            <p>Instant pro photos with Nano Banana + Gemini Image</p>
          </div>
          <div className="text-right">
            <p>Supabase status: {supabaseConfigured === null ? "Checking…" : supabaseConfigured ? "Connected" : "Not connected"}</p>
            <p>Stripe test mode ready • Localhost port 8754</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
