class AuthModal extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.role = '';
    }

    static get observedAttributes() {
        return ['open', 'role'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'open') {
            this.render();
        }
        if (name === 'role') {
            this.role = newValue;
            this.render();
        }
    }

    render() {
        const isOpen = this.hasAttribute('open');
        const roleTitle = this.role === 'logistics' ? 'Logistics Specialist' : 'Driver';
        
        this.shadowRoot.innerHTML = `
            <style>
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0,0,0,0.5);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    opacity: 0;
                    pointer-events: none;
                    transition: opacity 0.3s;
                }
                .modal-overlay.open {
                    opacity: 1;
                    pointer-events: all;
                }
                .modal-content {
                    background: white;
                    width: 100%;
                    max-width: 400px;
                    border-radius: 0.5rem;
                    padding: 2rem;
                    transform: translateY(20px);
                    transition: transform 0.3s;
                }
                .modal-overlay.open .modal-content {
                    transform: translateY(0);
                }
                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                }
                .modal-title {
                    font-size: 1.25rem;
                    font-weight: 600;
                    color: #1f2937;
                }
                .close-btn {
                    background: none;
                    border: none;
                    color: #6b7280;
                    cursor: pointer;
                }
                .form-group {
                    margin-bottom: 1rem;
                }
                .form-label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-size: 0.875rem;
                    color: #4b5563;
                }
                .form-input {
                    width: 100%;
                    padding: 0.5rem 0.75rem;
                    border: 1px solid #d1d5db;
                    border-radius: 0.375rem;
                    font-size: 0.875rem;
                }
                .form-input:focus {
                    outline: none;
                    border-color: #2563eb;
                    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
                }
                .submit-btn {
                    width: 100%;
                    padding: 0.5rem;
                    background: #2563eb;
                    color: white;
                    border: none;
                    border-radius: 0.375rem;
                    font-weight: 500;
                    cursor: pointer;
                    transition: background 0.2s;
                }
                .submit-btn:hover {
                    background: #1d4ed8;
                }
                .footer-text {
                    margin-top: 1rem;
                    text-align: center;
                    font-size: 0.875rem;
                    color: #6b7280;
                }
                .footer-text a {
                    color: #2563eb;
                    text-decoration: none;
                    font-weight: 500;
                }
            </style>
            <div class="modal-overlay ${isOpen ? 'open' : ''}">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 class="modal-title">${roleTitle} Login</h3>
                        <button class="close-btn" onclick="document.querySelector('auth-modal').removeAttribute('open')">
                            <i data-feather="x"></i>
                        </button>
                    </div>
                    <form>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" placeholder="Enter your email" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input type="password" class="form-input" placeholder="Enter your password" required>
                        </div>
                        <button type="submit" class="submit-btn">Login</button>
                    </form>
                    <p class="footer-text">Don't have an account? <a href="#">Contact admin</a></p>
                </div>
            </div>
        `;
        feather.replace();
    }
}
customElements.define('auth-modal', AuthModal);