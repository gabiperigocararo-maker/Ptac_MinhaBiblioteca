export default function Footer () {
    return (
        <footer classaName="mt-8 bg-green-800 text-white">
            <div className="mx-auto flex max-w-5x1 flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:justify-between">
                <p>Horário: segunda a sábado, das 08h até as 18h</p>
                <p>BIBLIOTECA DIGITAL - IFMS</p>
                <a
                href="https://gitHub.com"
                className="underline hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                >
                    Repositório no GitHub
                </a>
            </div>
        </footer>
    );
}