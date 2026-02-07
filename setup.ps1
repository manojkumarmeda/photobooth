# Setup Script for Photobooth Project

## Mobile App Setup

Write-Host "Installing React Native dependencies..." -ForegroundColor Green
cd Photobooth
npm install

# Link react-native-vector-icons
Write-Host "Linking native dependencies..." -ForegroundColor Green
npx react-native link react-native-vector-icons

Write-Host "Mobile app dependencies installed!" -ForegroundColor Green
Write-Host ""

## Backend Setup
Write-Host "Installing backend dependencies..." -ForegroundColor Green
cd ..\backend
npm install

# Generate Prisma client
Write-Host "Generating Prisma client..." -ForegroundColor Green
npx prisma generate

Write-Host "Backend dependencies installed!" -ForegroundColor Green
Write-Host ""
Write-Host "Setup complete!" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Set up PostgreSQL database"
Write-Host "2. Update backend/.env with your database URL"
Write-Host "3. Run: cd backend && npm run db:migrate"
Write-Host "4. Start backend: cd backend && npm run dev"
Write-Host "5. Start mobile app: cd Photobooth && npm run android"
