function Footer() {
  return (
    <footer className="planner-footer">
      <p>
        This project was completed by <strong>SE</strong>.
      </p>

      <p>
        It is available on{" "}
        <a
          href="https://github.com/sandye604x/Gift-Planner"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        {" "}and hosted on{" "}
        <a
          href="https://gift-planner-0pfl.onrender.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Render
        </a>.
      </p>

      <p className="footer-copyright">
        © {new Date().getFullYear()} Gift Planner. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;