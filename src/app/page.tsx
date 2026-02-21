export default function HomePage() {
    return (
        <main className="min-h-screen bg-emerald-300 flex flex-col justify-center items-center text-black">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Welcome to My Contact Page.....
            </h1>
            <p className="text-lg md:text-xl mb-8">
                Build using validation with Zod and React Hook Form
            </p>
            <a
                href="/contact"
                className="bg-white text-blue-500 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition"
            >
                Contact Us
            </a>
        </main>
    );
}
