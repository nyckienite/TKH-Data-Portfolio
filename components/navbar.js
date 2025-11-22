class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .nav-link {
                    position: relative;
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: -2px;
                    left: 0;
                    background-color: #3B82F6;
                    transition: width 0.3s ease;
                }
                .nav-link:hover::after {
                    width: 100%;
                }
            </style>
            <nav class="bg-white shadow-sm sticky top-0 z-50">
                <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16">
                        <div class="flex items-center">
                            <a href="#" class="text-xl font-bold text-gray-900 flex items-center">
                                <span class="text-primary">Data</span>Viz
                            </a>
                        </div>
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="#" class="nav-link text-gray-900 hover:text-primary transition duration-300">Home</a>
                            <a href="#skills" class="nav-link text-gray-900 hover:text-primary transition duration-300">Skills</a>
                            <a href="#projects" class="nav-link text-gray-900 hover:text-primary transition duration-300">Projects</a>
                            <a href="#contact" class="nav-link text-gray-900 hover:text-primary transition duration-300">Contact</a>
                            <a href="#" class="bg-primary hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition duration-300">
                                Resume
                            </a>
                        </div>
                        <div class="md:hidden flex items-center">
                            <button id="mobile-menu-button" class="text-gray-500 hover:text-gray-900 focus:outline-none">
                                <i data-feather="menu" class="w-6 h-6"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <!-- Mobile menu -->
                <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-gray-200">
                    <div class="px-2 pt-2 pb-3 space-y-1">
                        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:text-primary hover:bg-gray-50">Home</a>
                        <a href="#skills" class="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:text-primary hover:bg-gray-50">Skills</a>
                        <a href="#projects" class="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:text-primary hover:bg-gray-50">Projects</a>
                        <a href="#contact" class="block px-3 py-2 rounded-md text-base font-medium text-gray-900 hover:text-primary hover:bg-gray-50">Contact</a>
                        <a href="#" class="block px-3 py-2 rounded-md text-base font-medium text-white bg-primary hover:bg-primary-600">Resume</a>
                    </div>
                </div>
            </nav>
        `;

        // Mobile menu toggle
        const mobileMenuButton = this.shadowRoot.getElementById('mobile-menu-button');
        const mobileMenu = this.shadowRoot.getElementById('mobile-menu');
        
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            feather.replace();
        });
    }
}

customElements.define('custom-navbar', CustomNavbar);