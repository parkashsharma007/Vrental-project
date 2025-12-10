import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-vrental-teal text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">V-RENTAL</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:underline">About Us</Link></li>
              <li><Link to="/corporate" className="hover:underline">Corporate Materials</Link></li>
              <li><Link to="/hr" className="hover:underline">Human Resources</Link></li>
              <li><Link to="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Other</h3>
            <ul className="space-y-2">
              <li><Link to="/posting-rules" className="hover:underline">Posting Rules</Link></li>
              <li><Link to="/terms" className="hover:underline">Terms of Use</Link></li>
              <li><Link to="/privacy" className="hover:underline">Membership Agreement and Privacy Policy</Link></li>
              <li><Link to="/cookies" className="hover:underline">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-teal-600 pt-4 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex gap-4">
              <Link to="/about" className="hover:underline">About Us</Link>
              <span>|</span>
              <Link to="/terms" className="hover:underline">Terms & Conditions</Link>
              <span>|</span>
              <Link to="/services" className="hover:underline">Services</Link>
            </div>
            <div>Developed By Divyanshu Sharma</div>
            <div>All Copyrights Reserved to V-RENTAL</div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer



