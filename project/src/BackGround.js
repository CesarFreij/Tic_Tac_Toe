// UVCANVAS IMPORTS
import { Zenitho, Lumiflex, Novatrix, Velustro, Tranquiluxe, Xenon } from "uvcanvas";

// CSS IMPORTS
import './App.css';
export function BackGround({uvc, style, className, width, height, ...rest}) {
    // Wrap every uvcanvas component in a positioned container so we can reliably
    // size/place it regardless of whether the component accepts style/width/height.
    // Some components (e.g. Zenitho) do not accept props per the type definitions,
    // so passing style directly to them has no effect. The wrapper ensures the
    // background won't obscure the board grid and can be sized at 100% of its container.

    const wrapperStyle = {
        position: (style && style.position) || 'absolute',
        inset: (style && style.inset) || 0,
        width: (style && style.width) || '100%',
        height: (style && style.height) || '100%',
        zIndex: (style && style.zIndex) || 0,
        overflow: 'hidden',
        ...style,
    };

    const childStyle = { width: '100%', height: '100%' };
    const childProps = { ...rest };
    if (width) childProps.width = width;
    if (height) childProps.height = height;

    // helper to render a component inside the wrapper
    const renderWrapped = (Component) => (
        <div style={wrapperStyle} className={className}>
            <Component {...childProps} style={childStyle} />
        </div>
    );

    // eslint-disable-next-line default-case
    switch(uvc) {
        case 0: return renderWrapped(Velustro);
        case 1: return renderWrapped(Zenitho);
        case 2: return renderWrapped(Lumiflex);
        case 3: return renderWrapped(Novatrix);
        case 4: return renderWrapped(Velustro);
        case 5: return renderWrapped(Tranquiluxe);
        case 6: return renderWrapped(Novatrix);
        case 7: return renderWrapped(Xenon);
        case 8: return renderWrapped(Tranquiluxe);
    }
}