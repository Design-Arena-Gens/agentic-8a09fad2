import { useEffect, useRef } from 'react';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Sky gradient
    const skyGradient = ctx.createLinearGradient(0, 0, 0, height * 0.6);
    skyGradient.addColorStop(0, '#87CEEB');
    skyGradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, width, height * 0.6);

    // Sun
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(150, 100, 40, 0, Math.PI * 2);
    ctx.fill();

    // Ground - plowed field
    const groundGradient = ctx.createLinearGradient(0, height * 0.6, 0, height);
    groundGradient.addColorStop(0, '#8B7355');
    groundGradient.addColorStop(1, '#654321');
    ctx.fillStyle = groundGradient;
    ctx.fillRect(0, height * 0.6, width, height * 0.4);

    // Plowed rows in field
    ctx.strokeStyle = '#5C4033';
    ctx.lineWidth = 2;
    for (let i = 0; i < 10; i++) {
      const y = height * 0.6 + (i * 35);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(width / 2, y + 5, width, y);
      ctx.stroke();
    }

    // Helper function to draw ox
    function drawOx(x, y, isLeft) {
      const direction = isLeft ? 1 : -1;

      // Body
      ctx.fillStyle = '#8B4513';
      ctx.beginPath();
      ctx.ellipse(x, y, 60, 35, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.ellipse(x + (70 * direction), y - 10, 35, 30, 0, 0, Math.PI * 2);
      ctx.fill();

      // Horns
      ctx.strokeStyle = '#D2B48C';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + (60 * direction), y - 30);
      ctx.quadraticCurveTo(x + (55 * direction), y - 50, x + (65 * direction), y - 55);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + (80 * direction), y - 30);
      ctx.quadraticCurveTo(x + (85 * direction), y - 50, x + (75 * direction), y - 55);
      ctx.stroke();

      // Ears
      ctx.fillStyle = '#A0522D';
      ctx.beginPath();
      ctx.ellipse(x + (55 * direction), y - 25, 12, 20, Math.PI / 6 * direction, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x + (85 * direction), y - 25, 12, 20, -Math.PI / 6 * direction, 0, Math.PI * 2);
      ctx.fill();

      // Eyes
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x + (65 * direction), y - 15, 4, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.fillStyle = '#654321';
      ctx.beginPath();
      ctx.ellipse(x + (90 * direction), y - 5, 15, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Nostrils
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x + (85 * direction), y - 5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + (95 * direction), y - 5, 3, 0, Math.PI * 2);
      ctx.fill();

      // Legs
      ctx.strokeStyle = '#8B4513';
      ctx.lineWidth = 8;
      // Front legs
      ctx.beginPath();
      ctx.moveTo(x + (30 * direction), y + 30);
      ctx.lineTo(x + (30 * direction), y + 80);
      ctx.stroke();
      // Back legs
      ctx.beginPath();
      ctx.moveTo(x - (30 * direction), y + 30);
      ctx.lineTo(x - (30 * direction), y + 80);
      ctx.stroke();

      // Hooves
      ctx.fillStyle = '#000';
      ctx.fillRect(x + (25 * direction), y + 80, 10, 8);
      ctx.fillRect(x - (35 * direction), y + 80, 10, 8);

      // Tail
      ctx.strokeStyle = '#654321';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x - (60 * direction), y);
      ctx.quadraticCurveTo(x - (80 * direction), y + 20, x - (75 * direction), y + 40);
      ctx.stroke();
    }

    // Draw two oxen
    drawOx(300, 350, true);
    drawOx(500, 350, true);

    // Yoke connecting oxen
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(300, 340);
    ctx.lineTo(500, 340);
    ctx.stroke();

    // Plow
    ctx.fillStyle = '#654321';
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 8;

    // Plow beam
    ctx.beginPath();
    ctx.moveTo(400, 340);
    ctx.lineTo(650, 380);
    ctx.stroke();

    // Plow blade
    ctx.fillStyle = '#4A4A4A';
    ctx.beginPath();
    ctx.moveTo(620, 380);
    ctx.lineTo(680, 380);
    ctx.lineTo(670, 450);
    ctx.lineTo(630, 440);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Farmer
    const farmerX = 680;
    const farmerY = 330;

    // Farmer's body
    ctx.fillStyle = '#CD853F';
    ctx.beginPath();
    ctx.ellipse(farmerX, farmerY + 50, 25, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Farmer's head
    ctx.fillStyle = '#D2691E';
    ctx.beginPath();
    ctx.arc(farmerX, farmerY, 20, 0, Math.PI * 2);
    ctx.fill();

    // Turban
    ctx.fillStyle = '#FF6347';
    ctx.beginPath();
    ctx.ellipse(farmerX, farmerY - 5, 22, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(farmerX, farmerY - 15, 18, Math.PI, 0);
    ctx.fill();

    // Farmer's eyes
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(farmerX - 7, farmerY - 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(farmerX + 7, farmerY - 2, 2, 0, Math.PI * 2);
    ctx.fill();

    // Mustache
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(farmerX - 10, farmerY + 5);
    ctx.quadraticCurveTo(farmerX - 5, farmerY + 8, farmerX, farmerY + 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(farmerX, farmerY + 5);
    ctx.quadraticCurveTo(farmerX + 5, farmerY + 8, farmerX + 10, farmerY + 5);
    ctx.stroke();

    // Farmer's arms
    ctx.strokeStyle = '#CD853F';
    ctx.lineWidth = 10;
    // Left arm holding plow
    ctx.beginPath();
    ctx.moveTo(farmerX - 20, farmerY + 35);
    ctx.lineTo(farmerX - 30, farmerY + 70);
    ctx.lineTo(farmerX - 20, farmerY + 90);
    ctx.stroke();

    // Right arm
    ctx.beginPath();
    ctx.moveTo(farmerX + 20, farmerY + 35);
    ctx.lineTo(farmerX + 30, farmerY + 70);
    ctx.lineTo(farmerX + 20, farmerY + 90);
    ctx.stroke();

    // Farmer's legs
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(farmerX - 15, farmerY + 85, 12, 50);
    ctx.fillRect(farmerX + 3, farmerY + 85, 12, 50);

    // Feet
    ctx.fillStyle = '#654321';
    ctx.fillRect(farmerX - 18, farmerY + 135, 18, 8);
    ctx.fillRect(farmerX, farmerY + 135, 18, 8);

    // Add some grass tufts
    ctx.strokeStyle = '#228B22';
    ctx.lineWidth = 2;
    for (let i = 0; i < 15; i++) {
      const gx = Math.random() * width;
      const gy = height * 0.6 + Math.random() * 50;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx - 3, gy - 10);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + 3, gy - 10);
      ctx.stroke();
    }

    // Clouds
    function drawCloud(x, y) {
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.arc(x + 25, y, 25, 0, Math.PI * 2);
      ctx.arc(x + 50, y, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    drawCloud(500, 80);
    drawCloud(700, 120);

  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f0f0f0',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        fontSize: '2rem',
        marginBottom: '20px',
        color: '#333',
        textAlign: 'center'
      }}>
        किसान खेत में हल चला रहे हैं
      </h1>
      <canvas
        ref={canvasRef}
        width={900}
        height={600}
        style={{
          border: '3px solid #8B4513',
          borderRadius: '10px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          maxWidth: '100%',
          height: 'auto'
        }}
      />
      <p style={{
        marginTop: '20px',
        fontSize: '1.1rem',
        color: '#666',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        A farmer plowing the field with two oxen - Traditional Indian agriculture
      </p>
    </div>
  );
}
