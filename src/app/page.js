import Bootstrap from "bootstrap/dist/css/bootstrap.min.css";
export default function Home() {
  return (
    <>
      <main className="container d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: "100vh" }}>
        
        <h1 className="mb-3">Welcome to JustDial App</h1>
        <p className="mb-4">This is the home page.</p>

        <div className="d-flex flex-column gap-3 w-100 align-items-center">
          <a
            href="/cities"
            target="_blank"
            className="btn btn-primary w-50"
          >
            View Cities
          </a>

          <a
            href="/api/cities"
            target="_blank"
            className="btn btn-outline-primary w-50"
          >
            View Cities in JSON Format
          </a>
        </div>

      </main>
    </>
  );
}
