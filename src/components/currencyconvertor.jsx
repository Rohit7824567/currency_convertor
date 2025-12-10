import { useEffect, useState } from "react";

import currencyData from "../data/countriesCurrency.json";
import "../components/currencycss";

export default function
currencyconvertor() {
    const [from, setFrom] = useState("USD");
    const [to, setTo] = useState("INR");
    const [amount, setAmount] = useState(1);
    const [result, setResult] = useState("");

    const convert = () => {
        fetch(
             `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`
        )
        .then(res => res.json())
        .then(data => setResult(data.result));
    };

    useEffect(convert, [from, to, amount]);

    const swapCurrency =() => {
        setFrom(to);
        setTo(from);
    };

    const getFlag = (code) => currencyData.find(c => c.code === code)?.flag;

    return (
        <div className="convertor-contain">
            <h1 color="orange">currency convertor</h1>

            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                />

                <div className="currency-row">
                    <div className="currency-box">
                        <img src={`https://flagcdn.com/w40/${getFlag(from)}.png`} />
                        
                        <select value={from} onChange={e => setFrom(e.target.value)}>
                            {currencyData.map(c => (
                                <option key={c.code}
                                value={c.code}>
                                    {c.country} ({c.code})
                                </option>
                            ))}
                        </select>
                    </div>

                    <button className="swap-btn" onClick={swapCurrency}>BUTTON</button>

                    <div className="currency-box">
                        <img src={`https://flagcdn.com/w40/${getFlag(to)}.png`}/>

                        <select value={to} onChange={e => setTo(e.target.value)}>
                            {currencyData.map(c => (
                                <option key={c.code} value={c.code}>
                                    {country} ({c.code})
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="result-box">
                    {amount} {from} = <span>{result}{to}</span>
                </div>
        </div>
    );
}