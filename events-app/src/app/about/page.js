"use client";

export default function AboutPage() {
  return (
    <div className="about-page container py-4">
      <h1 className="mb-4">About Us</h1>
      <div className="p-4 bg-light rounded shadow-sm">
        <p>
          Welcome to our Event Management Dashboard! We aim to make it simple
          for you to create, manage, and view events with ease. Whether you're
          hosting a meetup, conference, or online session, our platform is
          built to help you stay organized.
        </p>
        <p>
          This project is powered by <strong>Next.js</strong> and{" "}
          <strong>Redux Toolkit</strong> for a smooth and responsive experience.
          We use a clean design with Bootstrap to make navigation intuitive.
        </p>
        <p>
          Our goal is to keep things fast, simple, and user-friendly so you can
          focus on what matters most — connecting with people and making great
          events happen.
        </p>
      </div>
    </div>
  );
}
