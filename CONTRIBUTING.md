# Contributing to NOCTRA

Thank you for your interest in contributing to **NOCTRA**! This is an open-source, art-directed e-commerce and brutalist design concept built with React, Vite, Tailwind CSS, and TypeScript.

## Development Setup

1. Fork and clone the repository:
   ```bash
   git clone https://github.com/your-username/premium-lighting-product-website.git
   cd "premium-lighting-product-website"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Run type-checking & production build:
   ```bash
   npm run build
   ```

## Contribution Guidelines

- **Art Direction & Design Tokens**: When proposing new components or modifying existing layouts, adhere strictly to the established design system tokens (`#101110`, `#1B1D1B`, `#F3EDE2`, `#B7B3AB`, `#DDBA87`).
- **Typography**: Utilize the display pairing of *Syne* and *Cinzel* for headlines, and *Plus Jakarta Sans* for clean body legibility.
- **Client-Side & Zero-Cost Architecture**: Maintain the zero-backend, zero-API key guarantee. Product data must remain locally typed in `src/data/products.ts`.
- **Accessibility**: Ensure keyboard focus visibility, screen reader labels, and non-commercial disclaimers remain intact.
- **Commit Messages**: Write clear, descriptive commit messages describing the visual or technical change.

## Code of Conduct

We are committed to providing a welcoming, inclusive, and harassment-free environment for all contributors. Please be respectful and constructive in all discussions and pull requests.

## License

By contributing to NOCTRA, you agree that your contributions will be licensed under the project's [MIT License](LICENSE).
