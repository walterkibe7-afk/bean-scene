import React, { useState } from "react";
import { 
  Dumbbell, 
  Clock, 
  Flame, 
  ChevronRight, 
  Play, 
  CheckCircle2,
  Trophy,
  ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const workouts = [
  {
    id: "1",
    title: "Full Body Awakening",
    level: "Beginner",
    duration: "20 min",
    calories: "150 kcal",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/beginner-workout-988e533e-1776263621096.webp",
    exercises: [
      { name: "Jumping Jacks", sets: "3 sets", reps: "30 sec" },
      { name: "Bodyweight Squats", sets: "3 sets", reps: "15 reps" },
      { name: "Push-ups", sets: "3 sets", reps: "10 reps" },
      { name: "Plank", sets: "3 sets", reps: "45 sec" },
    ]
  },
  {
    id: "2",
    title: "Power Strength Core",
    level: "Intermediate",
    duration: "45 min",
    calories: "450 kcal",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/intermediate-workout-756e6a66-1776263622055.webp",
    exercises: [
      { name: "Barbell Squats", sets: "4 sets", reps: "10 reps" },
      { name: "Bench Press", sets: "4 sets", reps: "10 reps" },
      { name: "Deadlifts", sets: "3 sets", reps: "8 reps" },
      { name: "Pull-ups", sets: "3 sets", reps: "Max reps" },
    ]
  },
  {
    id: "3",
    title: "HIIT Intensity Max",
    level: "Advanced",
    duration: "30 min",
    calories: "600 kcal",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/advanced-workout-6c58f33e-1776263622347.webp",
    exercises: [
      { name: "Burpees", sets: "5 sets", reps: "45 sec" },
      { name: "Mountain Climbers", sets: "5 sets", reps: "45 sec" },
      { name: "Kettlebell Swings", sets: "5 sets", reps: "20 reps" },
      { name: "Battle Ropes", sets: "5 sets", reps: "30 sec" },
    ]
  }
];

const Workouts: React.FC = () => {
  const [selectedWorkout, setSelectedWorkout] = useState<typeof workouts[0] | null>(null);
  const [isStarted, setIsStarted] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <AnimatePresence mode="wait">
          {!selectedWorkout ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="mb-10">
                <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Workout Plans</h1>
                <p className="text-slate-500 dark:text-slate-400">Choose a routine that fits your goals and level.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {workouts.map((workout) => (
                  <Card 
                    key={workout.id} 
                    className="border-none shadow-md hover:shadow-2xl transition-all duration-500 rounded-[32px] overflow-hidden group cursor-pointer bg-white dark:bg-slate-900"
                    onClick={() => setSelectedWorkout(workout)}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={workout.image} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        alt={workout.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge className={`border-none ${
                          workout.level === 'Beginner' ? 'bg-green-500' : 
                          workout.level === 'Intermediate' ? 'bg-blue-600' : 'bg-red-500'
                        }`}>
                          {workout.level}
                        </Badge>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <h3 className="text-2xl font-bold mb-2">{workout.title}</h3>
                        <div className="flex items-center gap-4 text-sm font-medium opacity-90">
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            {workout.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Flame size={14} />
                            {workout.calories}
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="text-slate-500 font-medium">{workout.exercises.length} Exercises</div>
                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-900 dark:text-white group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <ChevronRight size={20} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-16 p-10 bg-blue-600 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 text-center md:text-left">
                  <h2 className="text-3xl font-black mb-4">Custom Workout?</h2>
                  <p className="text-blue-100 max-w-md">Create your own exercise routine by selecting from over 200+ different exercises.</p>
                </div>
                <Button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-8 rounded-full text-xl font-bold shadow-2xl relative z-10">
                  Build Custom Plan
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto"
            >
              <Button 
                variant="ghost" 
                className="mb-8 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full gap-2 px-4"
                onClick={() => {
                  setSelectedWorkout(null);
                  setIsStarted(false);
                }}
              >
                <ArrowLeft size={20} />
                Back to Plans
              </Button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <div className="relative rounded-[40px] overflow-hidden shadow-2xl mb-8 aspect-square">
                    <img src={selectedWorkout.image} className="w-full h-full object-cover" alt={selectedWorkout.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  </div>
                  
                  <h1 className="text-4xl font-black mb-4">{selectedWorkout.title}</h1>
                  <div className="flex gap-4 mb-8">
                    <Badge variant="outline" className="px-4 py-1.5 rounded-full border-2 font-bold uppercase tracking-wider">{selectedWorkout.level}</Badge>
                    <Badge variant="outline" className="px-4 py-1.5 rounded-full border-2 font-bold uppercase tracking-wider">{selectedWorkout.duration}</Badge>
                  </div>
                  
                  <p className="text-slate-500 leading-relaxed mb-8">
                    This {selectedWorkout.level.toLowerCase()} routine is designed to help you achieve your fitness goals through a combination of high-intensity exercises and focused muscle engagement.
                  </p>

                  <Button 
                    className="w-full py-8 text-xl font-black rounded-[32px] bg-blue-600 hover:bg-blue-700 shadow-xl shadow-blue-500/30 gap-3"
                    onClick={() => setIsStarted(true)}
                  >
                    <Play fill="currentColor" size={24} />
                    START WORKOUT
                  </Button>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Dumbbell className="text-blue-600" />
                    Exercises List
                  </h3>
                  <div className="space-y-4">
                    {selectedWorkout.exercises.map((exercise, i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-[24px] shadow-sm border border-slate-100 dark:border-slate-800 group hover:border-blue-200 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                            {i + 1}
                          </div>
                          <div>
                            <div className="font-bold">{exercise.name}</div>
                            <div className="text-sm text-slate-500">{exercise.sets}</div>
                          </div>
                        </div>
                        <div className="text-blue-600 font-black">{exercise.reps}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-green-50 dark:bg-green-900/10 rounded-[24px] border border-green-100 dark:border-green-900/30 flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500 text-white rounded-xl flex items-center justify-center">
                      <Trophy size={24} />
                    </div>
                    <div>
                      <div className="font-bold text-green-700 dark:text-green-400">Potential Reward</div>
                      <div className="text-sm text-green-600 dark:text-green-500">+150 Performance Points</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Workouts;