import React, { useEffect, useState } from 'react'
import { Container, Image, Text,Title,Button, Flex,Stack, Group, Card, Center} from '@mantine/core'
import { IconRefresh } from '@tabler/icons-react';
import './Dice.css'


export default function Dice() {
  const [number , setNumber] = useState(1)
  const [computerNumber , setComputerNumber] = useState(1)
  const [rollCount, setRollCount] = useState(0)
  const [isRolling, setIsRolling] = useState(false);
  const [showBtn, setShowBtn] = useState(true)
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false)
  const [winner, sertWinner] = useState(null)

 


  
  const rollDice = () => {
  
    if(isRolling || gameOver) return;
    setIsRolling(true)
    const playRoll = Math.floor(Math.random() * 6) + 1;
    const comRoll = Math.floor(Math.random() * 6) + 1;

    setRollCount(prev => prev + 1);
    setNumber(playRoll);
    setComputerNumber(comRoll);

    if(playRoll === comRoll){
      setMessage("It's a draw, try again")
      sertWinner(null)
    }
    else if(playRoll === 6){
      setMessage("Congratulation! You win!");
      setGameOver(true)
      sertWinner('user')
    }
    else if(comRoll === 6){
      setMessage("Computer Wins")
      setGameOver(true)
      sertWinner('computer')
    }
    else {
      setMessage("No Win yet, keep playing.")
      sertWinner(null)
    }

    setTimeout(() => {
      setIsRolling(false)
    }, 1000);
  }



  const reset = () => {
    setNumber(1);
    setRollCount(0);
    setComputerNumber(1)
  }
 const show = () => {
   setShowBtn(false)
 }

 const playAgain = () => {
  setNumber(1);
  setComputerNumber(1);
  setRollCount(0);
  setMessage("");
  setGameOver(false);
  setIsRolling(false);
  sertWinner(null)
};


  return (
    <Container
     fluid
     mih={'100vh'}
     bg={'#E4EEEA'}
     mx={0}
     m={'auto'}
     p={'lg'}
     size={'xs'} >

      <Stack 
        align='center' 
        gap={'lg'} 
        >
         <Stack
        align='center'
        bg={'#F4F0EB'} 
        w={'100%'} 
        p={'xs'}
        style={{borderRadius: '10px'}}
       >
         <Title 
          c='#1B365D'
          ff={'monospace'}
          fw={800}
          order={2}>
         Dice Roll App  
         </Title>
         </Stack>
         
        {

         showBtn ?
         (
        <Center h="50vh">
      <Card 
        shadow="md" 
        padding="xl" 
        radius="lg" 
        withBorder 
        maw={400} 
        w="100%"
      >
        <Stack 
         align="center" 
         gap="md">
          <Title 
           order={1} 
           ff={'monospace'} 
           ta="center">
             Dice Game
          </Title>

          <Text 
           c="dimmed" 
           size='md' 
           ta="center"
           >
                Roll the dice and see if luck is on your side today          
           </Text>

          <Button 
            size="md" 
            radius="md" 
            bg={'#527553'}
            fullWidth 
            mt="sm"
            onClick={show}
          >
            Start Game
          </Button>
        </Stack>
        </Card>
        </Center>
         )
         :
         (
        <Stack 
         align='center' 
         gap={'xl'} 
         my={'lg'}
         >
        <Card 
         withBorder 
         w={'100%'}
         align='center'
         ff={'monospace'}
         shadow='sm'
         m={0}
         >
          <Text>{message}</Text>
        </Card>

        <Flex
        direction={{ base: 'column', sm: 'row' }}
        gap={'lg'}
        >
       <Card
        w={{base: 190, sm: 220}}
        h={{base: 200, sm: 260}}
        shadow={
          winner === 'user'
          ? '0 0 20px #36470e'
          : "md"
        }
        pr={'lg'}
        withBorder
        >
         <Text
          bg={'#E4EEEA'}
          style={{borderRadius: '5px'}}
          align='center'
          mb={'lg'}
          fw={600}
          size='lg'
         >You</Text>  
         <Center>
          <Image 
            m={'lg'}
            mr={'lg'}
            className={isRolling ? 'dice-image' : ''}
            key={rollCount}
            src={`/images/dice-${number}.png`}
            w={{base: 90, sm: 150}}
            h={{base: 90, sm: 150}}
            fit='contain'
            />
          </Center> 
         
        </Card>

        <Card
        w={{base: 190, sm: 220}}
        h={{base: 200, sm: 260}}
        shadow={
          winner === 'computer'
          ? '0 0 20px #769826'
          : "md"
        }
        pr={'lg'}
        withBorder
        >
         <Text
          bg={'#E4EEEA'}
          style={{borderRadius: '5px'}}
          align='center'
          mb={'lg'}
          fw={600}
          size='lg'
         >Computer</Text>  
         <Center>
          <Image 
            m={'lg'}
            ml={'xl'}
            className={isRolling ? 'dice-image-left' : ""}
            key={rollCount}
            src={`/images/dice-${computerNumber}.png`}
            w={{base: 90, sm: 150}}
            h={{base: 90, sm: 150}}
            fit='contain'
            />
          </Center> 
        </Card>
         
        </Flex> 
        
       
       <Group
        gap={'lg'}
        >
          <Button 
           rightSection={<IconRefresh size={20} />}
           bg={'#4E8D9C'}
           onClick={playAgain}
           >Play again</Button>
          <Button 
          fw={700}
          variant="gradient"
          gradient={{ from: 'blue', to: 'cyan', deg: 90 }}
          size='sm'
          onClick={rollDice}
          disabled={isRolling || gameOver}
          >
            {isRolling ? 'Rolling...' : 'Roll Your Dice'}
          
          </Button>
          <Button
          onClick={reset}
          disabled={gameOver}
          variant="gradient"
          gradient={{ from: 'blue', to: 'cyan', deg: 90 }}
          >Reset</Button>
       </Group>
       </Stack>

         )
         }

      </Stack>
    </Container>
  )
}
