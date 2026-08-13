import { useEffect, useState } from "react";
import { getStores } from "../services/storeService";

interface Store {
    id: number;
    name: string;
    email: string;
    address: string;
    owner_id: number | null;
    owner_name: string | null;
    owner_email: string | null;
}

function Stores() {
    const [stores, setStores] = useState<Store[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStores = async () => {
            try {
                const data = await getStores();

                if (data.success) {
                    setStores(data.stores);
                } else {
                    setError(data.message || "Failed to load stores");
                }
            } catch (err) {
                console.error(err);
                setError("Unable to connect to server");
            } finally {
                setLoading(false);
            }
        };

        fetchStores();
    }, []);

    if (loading) {
        return <p>Loading stores...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h1>Stores</h1>

            {stores.length === 0 ? (
                <p>No stores found.</p>
            ) : (
                stores.map((store) => (
                    <div key={store.id}>
                        <h2>{store.name}</h2>
                        <p>{store.address}</p>
                        <p>{store.email}</p>
                        <p>
                            Owner: {store.owner_name || "No owner assigned"}
                        </p>
                    </div>
                ))
            )}
        </div>
    );
}

export default Stores;