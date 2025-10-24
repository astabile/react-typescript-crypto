import { useCryptoStore } from '../store'
import { useMemo } from 'react'
import Spinner from './Spinner';

export default function CryptoPriceDisplay() {
    const result = useCryptoStore((state) => state.result)
    const loading = useCryptoStore((state) => state.loading)
    const hasResult = useMemo(() => Object.keys(result).length > 0, [result]);

    return (
        <div className="result-wrapper">
            {loading ? <Spinner /> : hasResult && (
                <>
                    <div className="result">
                        <img src={`https://cryptocompare.com${result.IMAGEURL}`} alt={result.IMAGEURL} />
                        <div>
                            <p>Price: <span>{result.PRICE}</span></p>
                            <p>Highest price of the day: <span>{result.HIGHDAY}</span></p>
                            <p>Lowest price of the day: <span>{result.LOWDAY}</span></p>
                            <p>Variation last 24 hours: <span>{result.CHANGEPCT24HOUR}</span></p>
                            <p>Last update: <span>{result.LASTUPDATE}</span></p>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}