import { useState, useCallback, useEffect, useRef } from 'react';
import usePasswordGenerator from './hooks/usePasswordGenerator';

function PasswordGenerator() {

    const {
        length,
        setLength,
        numberAllowed,
        setNumberAllowed,
        characterAllowed,
        setCharacterAllowed,
        passwords,
        passwordCount,
        setPasswordCount,
        excludeSimilar,
        setExcludeSimilar,
        strength,
        error,
        isGenerated,
        generatePassword
    } = usePasswordGenerator();

    const passwordRef = useRef(null);

    const [isCopied, setIsCopied] = useState(false);

    const copyPassword = useCallback(async () => {
        if (passwordRef.current) {
            passwordRef.current.select();

            await navigator.clipboard.writeText(passwordRef.current.value);

            setIsCopied(true);

            setTimeout(() => {
                setIsCopied(false);
            }, 1500);
        }
    }, []);

    // keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.ctrlKey && event.key === 'Enter') {
                event.preventDefault();
                generatePassword();
            }

            if (
                event.ctrlKey &&
                event.shiftKey &&
                event.key.toLowerCase() === 'c'
            ) {
                event.preventDefault();
                copyPassword();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [generatePassword, copyPassword]);

    return (
        <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">

            <h1 className="text-white text-center my-3 text-xl">
                Password Generator
            </h1>

            <div className="flex shadow rounded-lg overflow-hidden mb-4">
                <input
                    ref={passwordRef}
                    type="text"
                    value={passwords[0] || ''}
                    className="outline-none w-full py-1 px-3"
                    placeholder="Password"
                    readOnly />

                <button
                    onClick={copyPassword}
                    className={`outline-none text-white px-3 py-1 shrink-0 ${
                        isCopied ? 'bg-green-600' : 'bg-blue-700'}`} >
                    {isCopied ? 'Copied!' : 'Copy'}
                </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
                <label className="text-white">
                    Number of passwords:
                </label>

                <input
                    type="number"
                    min={1}
                    max={5}
                    value={passwordCount}
                    onChange={(e) => {
                        const value = Number(e.target.value);

                        if (value >= 1 && value <= 5) {
                            setPasswordCount(value);
                        }
                    }}
                    className="w-16 rounded px-2 py-1 text-gray-900" />
            </div>

            {passwords.length > 1 && (
                <div className="mb-4">
                    <h2 className="text-white font-semibold mb-2">
                        Generated Passwords
                    </h2>

                    <div className="space-y-2">
                        {passwords.map((item, index) => (
                            <div
                                key={index}
                                className="bg-gray-700 text-white rounded px-3 py-2 break-all" >
                                {index + 1}. {item}
                            </div>
                        ))}
                    </div>
                </div>
            )}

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
                    <span
                        className={`font-bold ${
                            strength === 'Weak'
                                ? 'text-red-500'
                                : strength === 'Moderate'
                                ? 'text-yellow-400'
                                : 'text-green-500'}`} >
                        {strength}
                    </span>
                </p>
            </div>

            <div className="w-full bg-gray-600 rounded-full h-2 mt-2 mb-4">
                <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                        strength === 'Weak'
                            ? 'w-1/3 bg-red-500'
                            : strength === 'Moderate'
                            ? 'w-2/3 bg-yellow-400'
                            : 'w-full bg-green-500'}`} />
            </div>

            <button
                onClick={generatePassword}
                className={`w-full text-white py-2 rounded-lg ${
                    isGenerated ? 'bg-blue-600' : 'bg-green-600'}`} >
                Generate Passwords
            </button>

        </div>
    );
}

export default PasswordGenerator;