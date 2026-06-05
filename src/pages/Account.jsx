export default function Account() {
  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold mb-4">Account Settings</h1>

      <div className="flex items-center gap-3 mb-4">
        <img
          src="https://i.pravatar.cc/100"
          className="w-14 h-14 rounded-full"
        />

        <div>
          <h2 className="font-semibold">Marry Doe</h2>
          <p className="text-sm text-gray-500">Marry@gmail.com</p>
        </div>
      </div>

      <p className="text-gray-600 text-sm border-b border-dashed pb-4">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
      </p>
    </div>
  );
}
