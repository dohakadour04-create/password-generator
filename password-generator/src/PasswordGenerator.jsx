import { useState } from 'react';

function PasswordGenerator() {

    const [length, setLength] = useState(10);

    const [numberAllowed, setNumberAllowed] = useState(false);

    const [characterAllowed, setCharacterAllowed] = useState(false);

    const [password, setPassword] = useState('');

    const generatePassword = () => {
        let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

        if (numberAllowed) {
            characters += '0123456789';
        }

        if (characterAllowed) {
            characters += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        }

        let generatedPassword = '';

        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);

            generatedPassword += characters[randomIndex];
        }

        setPassword(generatedPassword);
        };

        const copyPassword = () => {
            navigator.clipboard.writeText(password);
        };

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
        <h1 className="text-white text-center my-3 text-xl">
        Password Generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly />
        <button
            onClick={copyPassword}
            className="outline-none bg-blue-700 text-white px-3 py-1 shrink-0" >
            Copy
        </button>
        </div>

        <div className="flex items-center gap-x-2 mb-4">
        <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))} />
        <label className="text-white">
            Length: {length}
        </label>
        </div>

        <div className="flex items-center gap-x-2 mb-4">
        <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)} />
        <label className="text-white">Numbers</label>

        <input
            type="checkbox"
            checked={characterAllowed}
            onChange={() => setCharacterAllowed((prev) => !prev)} />
        <label className="text-white">Characters</label>
        </div>

        <button
            onClick={generatePassword}
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700" >
            Generate Password
            </button>
    </div>
    );
}

export default PasswordGenerator;