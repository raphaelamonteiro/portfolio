'use client';

import { useTranslation } from '@/app/providers';

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="border-t border-lilac/20 py-8 mt-auto">
            <div className="max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ash">
                <div className="flex items-center gap-2">
                    <p className="text-sm text-ash text-center md:text-left">{t.footer.rights}</p>
                </div>

                <div className="flex items-center gap-6">
                    <a href="https://github.com/raphaelamonteiro" target="_blank" rel="noopener noreferrer"
                        className="text-sm text-ash hover:text-bone transition-colors">
                        GitHub
                    </a>
                    <a href="https://linkedin.com/in/raphaelamonteiro" target="_blank" rel="noopener noreferrer"
                        className="text-sm text-ash hover:text-bone transition-colors">
                        LinkedIn
                    </a>
                    <a href="mailto:raphaelabm.dev@gmail.com"
                        className="text-sm text-ash hover:text-bone transition-colors">
                        E-mail
                    </a>
                </div>
            </div>
        </footer>
    );
}
