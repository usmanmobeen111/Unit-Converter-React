const Notification = ({ message, show }) => {
  if (!show) return null;

  return (
    <div className="fixed top-4 right-4 bg-gradient-to-r from-accent to-primary text-white p-3 rounded-lg shadow-lg animate-bounce">
      {message}
    </div>
  );
};

export default Notification;
