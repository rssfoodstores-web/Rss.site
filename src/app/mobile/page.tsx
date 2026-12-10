import Link from "next/link";

export const metadata = {
  title: "Download the RSS Foods app",
  description: "Download the RSS Foods Android app and test mobile ordering.",
};

export default function MobileDownloadPage() {
  return (
    <main className="min-h-[70vh] bg-[#fff8f1] px-6 py-16">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-[#eadfd5] sm:p-12">
        <img src="/logo.png" alt="RSS Foods" className="mx-auto mb-8 h-20 w-auto object-contain" />
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#a44b1c]">RSS Foods mobile</p>
        <h1 className="mb-4 text-3xl font-bold text-[#241b3f]">Take RSS Foods with you</h1>
        <p className="mb-8 text-base leading-7 text-slate-600">
          Download the Android app to browse products, manage your cart, place orders, and use your RSS Foods account from your phone.
        </p>
        <a
          href="/rss-foods-mobile.apk"
          download
          className="inline-flex w-full items-center justify-center rounded-2xl bg-[#f58220] px-6 py-4 text-lg font-bold text-white transition hover:bg-[#d96d12]"
        >
          Download Android APK
        </a>
        <p className="mt-4 text-xs text-slate-500">
          Open the downloaded APK to install RSS Foods. If Android asks, allow your browser to install it.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          If you installed the earlier development build, uninstall that version before installing this release.
        </p>
        <Link href="/" className="mt-8 inline-block text-sm font-semibold text-[#a44b1c] hover:underline">
          Back to RSS Foods
        </Link>
      </div>
    </main>
  );
}


