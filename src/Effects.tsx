import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects({ sourceId }: { sourceId: string }) {
    const [message, setMessage] = useState(-1);

    useEffect(() => {
        setMessage(-1);
        subscribe(sourceId, setMessage);
        return () => unsubscribe(sourceId, setMessage);
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}
