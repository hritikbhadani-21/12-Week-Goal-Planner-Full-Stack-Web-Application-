const Landing = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to WeekPlanner</h1>
      <p className="mb-6">Plan, Track, and Achieve your goals in 12 weeks</p>
      <div className="space-x-4">
        <a href="/register" className="px-4 py-2 bg-blue-600 text-white rounded">Get Started</a>
        <a href="/login" className="px-4 py-2 bg-gray-600 text-white rounded">Sign In</a>
      </div>
    </div>
  );
};

export default Landing;
