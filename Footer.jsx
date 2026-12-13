export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <p>
          © <span id="year">{new Date().getFullYear()}</span> Bano Qabil. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
