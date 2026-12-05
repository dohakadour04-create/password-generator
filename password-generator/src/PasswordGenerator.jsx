import { useState, useCallback, useEffect } from 'react';

function PasswordGenerator() {

    const [length, setLength] = useState(10);

    const [numberAllowed, setNumberAllowed] = useState(false);

    const [characterAllowed, setCharacterAllowed] = useState(false);

    const [password, setPassword] = useState('');

    const [isGenerated, setIsGenerated] = useState(false);

    const [excludeSimilar, setExcludeSimilar] = useState(false);

    const [strength, setStrength] = useState('Weak');

    const [error, setError] = useState('');

    useEffect(() => {
        let score = 0;

        if (length >= 8) score++;
        if (length >= 12) score++;
        if (numberAllowed) score++;
        if (characterAllowed) score++;

        if (score <= 1) {
            setStrength('Weak');
        } else if (score <= 3) {
            setStrength('Moderate');
        } else {
            setStrength('Strong');
        }
    }, [length, numberAllowed, characterAllowed]);

    const generatePassword = useCallback(() => {

        setError('');

        if (!numberAllowed && !characterAllowed) {
            setError('Please select Numbers or Special Characters.');
            return;
        }

        if (length < 6 || length > 100) {
            alert('Password length must be between 6 and 100 characters.');
            return;
        }
        let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

        if (excludeSimilar) {
            characters = characters.replace(/[il1o0]/gi, '');
        }

        if (numberAllowed) {
            characters += '0123456789';
        }

        if (characterAllowed) {
            characters += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        }

        let generatedPassword = '';

            if (numberAllowed) {
            generatedPassword += '0123456789'[
                Math.floor(Math.random() * 10)
            ];
        }

            if (characterAllowed) {
            const specialCharacters = '!@#$%^&*()_+-=[]{}|;:,.<>?';

            generatedPassword += specialCharacters[
                Math.floor(Math.random() * specialCharacters.length)
            ];
        }

        for (let i = generatedPassword.length; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);

            generatedPassword += characters[randomIndex];
        }

        setPassword(generatedPassword);
        setIsGenerated(true);

        setTimeout(() => {
        setIsGenerated(false);
        }, 500);
        }, [length, numberAllowed, characterAllowed, excludeSimilar]);

        useEffect(() => {
            if (numberAllowed || characterAllowed) {
                generatePassword();
            }
        }, [generatePassword, numberAllowed, characterAllowed]);

        const copyPassword = () => {
            navigator.clipboard.writeText(password);
        };

        useEffect(() => {
            const handleKeyDown = (event) => {
                if (event.ctrlKey && event.key === 'Enter') {
                    event.preventDefault();
                    generatePassword();
                }

                if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'c') {
                    event.preventDefault();
                    navigator.clipboard.writeText(password);
                }
            };

            window.addEventListener('keydown', handleKeyDown);

            return () => {
                window.removeEventListener('keydown', handleKeyDown);
            };
        }, [generatePassword, password]);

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

        {error && (
            <p className="text-red-400 text-sm mb-3">
                {error}
            </p>
        )}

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

        <label className="flex items-center gap-2 text-white mb-3">
            <input
                type="checkbox"
                checked={excludeSimilar}
                onChange={(e) => setExcludeSimilar(e.target.checked)} />
            Exclude similar characters (i, l, 1, o, 0)
        </label>

        <p className="text-sm text-gray-300 mb-3">
          {numberAllowed && characterAllowed
            ? 'Strong options: letters, numbers and special characters.'
            : numberAllowed || characterAllowed
            ? 'Moderate options: consider enabling both numbers and special characters.'
            : 'Basic options: letters only. Enable numbers and special characters for stronger passwords.'}
        </p>

        <div className="mb-4">
            <p className="text-white text-sm">
                Password Strength:{' '}
                <span className={`font-bold ${
                    strength === 'Weak'
                        ? 'text-red-500'
                        : strength === 'Moderate'
                        ? 'text-yellow-400'
                        : 'text-green-500'}`}>
                    {strength}
                </span>
            </p>
        </div>

        <div className="w-full bg-gray-600 rounded-full h-2 mt-2">
            <div
                className={`h-2 rounded-full transition-all duration-300 ${
                    strength === 'Weak'
                        ? 'w-1/3 bg-red-500'
                        : strength === 'Moderate'
                        ? 'w-2/3 bg-yellow-400'
                        : 'w-full bg-green-500'}`}>
            </div>
        </div>

        <button
            onClick={generatePassword}
            className={`w-full text-white py-2 rounded-lg ${
                isGenerated ? 'bg-blue-600' : 'bg-green-600'}`} >
            Generate Password
        </button>
    </div>
    );
}

export default PasswordGenerator;