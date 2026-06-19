import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container text-center">

        <h5 className="mb-3">
          Connect With Me
        </h5>

        <div className="d-flex justify-content-center gap-4 fs-2">

          <a
            href="https://github.com/musaib-tamboli"
            target="_blank"
            rel="noreferrer"
            className="text-white"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/musaib-tamboli"
            target="_blank"
            rel="noreferrer"
            className="text-info"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:musaibtamboli05@gmail.com"
            className="text-danger"
          >
            <FaEnvelope />
          </a>

        </div>

        <p className="mt-3 mb-0">
          © 2026 Assignment Tracker
        </p>

        <small>
          Developed by Musaib Tamboli
        </small>

      </div>
    </footer>
  );
}

export default Footer;