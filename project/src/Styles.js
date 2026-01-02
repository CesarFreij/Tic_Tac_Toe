// CSS STYLES
export const styles = {
    container: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        width: '100%',
        minHeight: '100vh',
        boxSizing: 'border-box',
        padding: '20px',
    },
    text: {
        position: 'relative',
        marginBottom: '16px',
        fontSize: '30px',
        fontWeight: 'bold',
        color: '#000',
    },
    board: {
        position: "relative",
        width: 'min(90vw, 600px)',
        maxWidth: '600px',
        aspectRatio: '1 / 1',
        height: 'auto',
        cursor: 'pointer',
        Padding: '20px',

    },
    line: {
        position: "absolute",
        backgroundColor: "black",
    },
    vertical: {
        width: "8px",
        height: "100%",
        transform: "translateX(-50%)",
    },
    horizontal: {
        height: "8px",
        width: "100%",
        transform: "translateY(-50%)",
    },
    boxContainer: {
        display: 'grid',
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        width: '100%',
        height: '100%',
    },
    box: {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 'clamp(24px, 6vw, 60px)',
        fontWeight: 'bold',
        color: '#000',
    }
};

export function AnimationStyles() {
return (
        <>
            <style>
                {`
                @keyframes pulse {
                    0% { transform: scale(0); }
                    80% { transform: scale(1.1); }
                    100% { transform: scale(1); }
                }
                .pulse {
                    animation: pulse 1s ease-in-out;
                    transform-origin: center center;
                }
                `}
            </style>
        </>
    )
}
