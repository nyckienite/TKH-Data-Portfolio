class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .social-icon {
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    transform: translateY(-3px);
                }
            </style>
            <footer class="bg-gray-800 text-white py-12">
                <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 class="text-xl font-bold mb-4">DataViz Voyager</h3>
                            <p class="text-gray-400">
                                Transforming data into insights and beautiful visualizations to drive decision making.
                            </p>
                        </div>
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
                            <ul class="space-y-2">
                                <li><a href="#" class="text-gray-400 hover:text-white transition duration-300">Home</a></li>
                                <li><a href="#skills" class="text-gray-400 hover:text-white transition duration-300">Skills</a></li>
                                <li><a href="#projects" class="text-gray-400 hover:text-white transition duration-300">Projects</a></li>
                                <li><a href="#contact" class="text-gray-400 hover:text-white transition duration-300">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Connect</h4>
                            <div class="flex space-x-4">
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="github" class="w-6 h-6"></i>
                                </a>
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="linkedin" class="w-6 h-6"></i>
                                </a>
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="twitter" class="w-6 h-6"></i>
                                </a>
                                <a href="#" class="social-icon text-gray-400 hover:text-white">
                                    <i data-feather="mail" class="w-6 h-6"></i>
                                </a>
                            </div>
                            <p class="mt-4 text-gray-400">alex@datavizvoyager.com</p>
                        </div>
                    </div>
                    <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; ${new Date().getFullYear()} DataViz Voyager. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);