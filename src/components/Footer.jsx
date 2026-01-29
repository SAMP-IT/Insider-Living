import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Anonymous forums and real discussions about NYC apartment buildings.
              The concerns renters and buyers actually care about.
            </p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>Platform</h4>
              <a href="/explore">Explore Buildings</a>
              <a href="/about">About Us</a>
              <a href="/about">How It Works</a>
              <a href="/about">Community Guidelines</a>
            </div>
            <div className="footer-col">
              <h4>Neighborhoods</h4>
              <a href="/search?q=Upper East Side">Upper East Side</a>
              <a href="/search?q=Williamsburg">Williamsburg</a>
              <a href="/search?q=Chelsea">Chelsea</a>
              <a href="/search?q=Astoria">Astoria</a>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <a href="/about">Terms of Service</a>
              <a href="/about">Privacy Policy</a>
              <a href="/about">Disclaimer</a>
              <a href="/about">Contact</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Insider Living. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="/about">Terms</a>
            <a href="/about">Privacy</a>
            <a href="/about">Guidelines</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
