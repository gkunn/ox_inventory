import React from 'react';
import { createPortal } from 'react-dom';
import { SlotWithItem } from '../../typings';
import { getItemUrl } from '../../helpers';
import { Items } from '../../store/items';

interface Props {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  item?: SlotWithItem;
}

const ItemDetailsModal: React.FC<Props> = ({ visible, setVisible, item }) => {
  if (!visible || !item) return null;

  const label = item.metadata?.label || Items[item.name]?.label || item.name;
  const imageUrl = getItemUrl(item);

  return createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
      }}
      onClick={() => setVisible(false)}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          padding: '2rem',
          position: 'relative',
          width: '100%',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              textAlign: 'center',
              color: 'white',
              textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)',
            }}
          >
            {label}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 'calc(50% + 150px)',
              top: '50%',
              transform: 'translateY(-50%)',
              cursor: 'pointer',
              zIndex: 1000,
              color: 'white',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              borderRadius: '50%',
              width: '1.8rem',
              height: '1.8rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              transition: 'all 0.2s ease',
            }}
            onClick={() => setVisible(false)}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 0, 0, 0.8)';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="0.9em" viewBox="0 0 400 528" fill="currentColor">
              <path d="M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 256 376.6 84.5z" />
            </svg>
          </div>
        </div>
        {imageUrl && (
          <img
            src={imageUrl}
            alt={label}
            style={{
              width: '500px',
              maxWidth: '500px',
              maxHeight: '500px',
              height: 'auto',
              objectFit: 'contain',
              imageRendering: 'auto',
              backfaceVisibility: 'hidden',
              transform: 'translateZ(0)',
            }}
          />
        )}
      </div>
    </div>,
    document.body
  );
};

export default ItemDetailsModal;
