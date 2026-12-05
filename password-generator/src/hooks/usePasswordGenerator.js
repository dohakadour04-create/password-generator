import { useState, useCallback, useEffect } from 'react';

function usePasswordGenerator() {

    const [length, setLength] = useState(10);

    const [numberAllowed, setNumberAllowed] = useState(false);
    
    const [characterAllowed, setCharacterAllowed] = useState(false);
    
    const [passwords, setPasswords] = useState([]);
    
    const [excludeSimilar, setExcludeSimilar] = useState(false);
    
    const [strength, setStrength] = useState('Weak');
    
    const [error, setError] = useState('');
    
    const [isGenerated, setIsGenerated] = useState(false);

    const [passwordCount, setPasswordCount] = useState(1);

    
const generatePassword = useCallback(() => {
    setError('');

    if (!numberAllowed && !characterAllowed) {
        setError('Please select Numbers or Special Characters.');
        return;
    }

    if (length < 6 || length > 100) {
        setError('Password length must be between 6 and 100 characters.');
        return;
    }

    if (!Number.isInteger(passwordCount) || passwordCount < 1 || passwordCount > 5) {
    setError('Please choose between 1 and 5 passwords.');
    return;
}

    const generatedPasswords = [];

    for (let count = 0; count < passwordCount; count++) {

        let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

        if (excludeSimilar) {
            characters = characters.replace(/[il1o0]/gi, '');
        }

        const numbers = excludeSimilar ? '23456789' : '0123456789';

        if (numberAllowed) {
            characters += numbers;
        }

        const specialCharacters = '!@#$%^&*()_+-=[]{}|;:,.<>?';

        if (characterAllowed) {
            characters += specialCharacters;
        }

        let generatedPassword = '';

        if (numberAllowed) {
            generatedPassword += numbers[
                Math.floor(Math.random() * numbers.length)
            ];
        }

        if (characterAllowed) {
            generatedPassword += specialCharacters[
                Math.floor(Math.random() * specialCharacters.length)
            ];
        }

        for (let i = generatedPassword.length; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            generatedPassword += characters[randomIndex];
        }

        generatedPasswords.push(generatedPassword);
    }

    setPasswords(generatedPasswords);
    setIsGenerated(true);

    setTimeout(() => {
        setIsGenerated(false);
    }, 500);

}, [length, numberAllowed, characterAllowed, excludeSimilar, passwordCount]);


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

    useEffect(() => {
        if (numberAllowed || characterAllowed) {
            generatePassword();
        }
    }, [generatePassword, numberAllowed, characterAllowed]);

    return {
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
    };
}

export default usePasswordGenerator;