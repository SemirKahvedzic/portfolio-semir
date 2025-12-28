const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-6 sm:py-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs sm:text-sm text-muted-foreground">
            © {new Date().getFullYear()}{' '}
            <a 
              href="https://portfoliosemir.com/" 
              className="hover:text-primary transition-colors font-medium"
            >
              Semir Kahvedžić
            </a>
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;