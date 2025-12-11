"use client";

type Props = {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Input({ label, type = "text", value, onChange }: Props) {
  return (
    <div className="flex flex-col w-full">
      <label className="text-gray-300 text-sm mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="bg-gray-700 px-3 py-2 rounded border border-gray-600 
                  text-white focus:border-blue-500 outline-none"
      />
    </div>
  );
}
