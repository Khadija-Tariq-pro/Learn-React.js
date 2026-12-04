import {Bookmark} from 'lucide-react'
import Cards from './cards'
import './App.css'

function App() {

const jobs = [
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    company: "Amazon",
    posted: "5 days ago",
    role: "Senior UI/UX Designer",
    type: "Part-Time",
    level: "Senior Level",
    pay: "$120/hr",
    location: "Lahore, Pakistan"
  },
  {
    id: 2,
    logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/960px-Google_Favicon_2025.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20251015042304",
    company: "Google",
    posted: "3 days ago",
    role: "Backend Developer",
    type: "Full-Time",
    level: "Entry Level",
    pay: "$150/hr",
    location: "Karachi, Pakistan"
  },
  {
    id: 3,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgM30vImajR0hGKpvIBs86QDNtcz6eAWwrQIzRNfPUMw&s=10",
    company: "Microsoft",
    posted: "2 weeks ago",
    role: "Frontend Developer",
    type: "Full-Time",
    level: "Senior Level",
    pay: "$100/hr",
    location: "Islamabad, Pakistan"
  },
  {
    id: 4,
    logo: "https://cdn.simpleicons.org/apple",
    company: "Apple",
    posted: "1 week ago",
    role: "React Developer",
    type: "Part-Time",
    level: "Junior Level",
    pay: "$80/hr",
    location: "Lahore, Pakistan"
  },
  {
    id: 5,
    logo: "https://cdn.simpleicons.org/meta",
    company: "Meta",
    posted: "4 days ago",
    role: "Software Engineer",
    type: "Full-Time",
    level: "Mid Level",
    pay: "$90/hr",
    location: "Remote, Pakistan"
  },
  {
    id: 6,
    logo: "https://cdn.simpleicons.org/netflix",
    company: "Netflix",
    posted: "3 weeks ago",
    role: "Product Designer",
    type: "Full-Time",
    level: "Senior Level",
    pay: "$130/hr",
    location: "Karachi, Pakistan"
  },
  {
    id: 7,
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtMp1fHZwJuQSEZK6_WkuPty9bTz08ZTVXfqc3-dLoBXD2IkVMY4G0MSu6&s=10",
    company: "Adobe",
    posted: "10 weeks ago",
    role: "Data Analyst",
    type: "Part-Time",
    level: "Entry Level",
    pay: "$75/hr",
    location: "Islamabad, Pakistan"
  },
  {
    id: 8,
    logo: "https://cdn.simpleicons.org/github",
    company: "GitHub",
    posted: "6 days ago",
    role: "Full Stack Developer",
    type: "Full-Time",
    level: "Mid Level",
    pay: "$110/hr",
    location: "Lahore, Pakistan"
  }
];

  return (
    
  <div className="w-full min-h-screen bg-[#f3f3f3] p-6 grid grid-cols-4 gap-6 content-start">
  {jobs.map((job) => (
    <Cards job={job} />
  ))}
  </div>

  )
}

export default App
