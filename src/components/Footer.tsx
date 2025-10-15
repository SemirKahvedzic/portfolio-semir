const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background border-t border-glass py-8">
      <div className="container mx-auto px-6">
        <div className="text-center text-muted-foreground">
          <p className="text-sm">
            © {currentYear} All rights reserved by Semir Kahvedzic
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
