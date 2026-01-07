# 1. Start with a base system (like installing Windows/Linux)
# We use "Node" because Next.js needs Node to run.
FROM node:20-slim

# 2. Create a folder inside the box called "app"
WORKDIR /app

# 3. Copy our dependency list (package.json) into the box
COPY package*.json ./

# 4. Install the dependencies (node_modules) inside the box
RUN npm install

# 5. Copy all the rest of your code into the box
COPY . .

# 6. Build the Next.js app (prepare it for production)
RUN npm run build

# 7. The command to start the app when the box opens
CMD ["npx", "next", "start", "-H", "0.0.0.0"]