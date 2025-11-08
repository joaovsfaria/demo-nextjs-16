export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "Tech Summit 2025",
    slug: "tech-summit-2025",
    location: "São Paulo, SP",
    date: "2025-03-12",
    time: "09:00",
  },
  {
    image: "/images/event2.png",
    title: "React Conf Brazil",
    slug: "react-conf-brazil",
    location: "Rio de Janeiro, RJ",
    date: "2025-04-20",
    time: "10:30",
  },
  {
    image: "/images/event3.png",
    title: "Next.js Meetup",
    slug: "nextjs-meetup",
    location: "Curitiba, PR",
    date: "2025-05-05",
    time: "19:00",
  },
  {
    image: "/images/event4.png",
    title: "AI & Startups Expo",
    slug: "ai-startups-expo",
    location: "Belo Horizonte, MG",
    date: "2025-06-14",
    time: "14:00",
  },
  {
    image: "/images/event5.png",
    title: "Frontend Masters Workshop",
    slug: "frontend-masters-workshop",
    location: "Porto Alegre, RS",
    date: "2025-07-22",
    time: "08:30",
  },
  {
    image: "/images/event6.png",
    title: "Dev Conference LatAm",
    slug: "dev-conference-latam",
    location: "Recife, PE",
    date: "2025-09-10",
    time: "11:00",
  },
];
