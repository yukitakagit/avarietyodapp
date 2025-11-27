"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Play, Pause, RotateCcw } from "lucide-react"

export function Timer() {
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout>()
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio(
      "data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZSA0PVqzn77BdGAc+mdjzzn0pBSh+zPLaizsIGGS57OihUBELTKXh8bllHAU2jtTx0H8rBSp7yvHajDsIF2i56+mjUxEJS6Pg8bhlHAU1jdTx0IAsBSl7y/DajDwIF2S46+mjUxEKSqTg8bdlHAU0jNTx0IAsBSl7y/DajDwIF2S46+mjUxEKSqTg8bdlHAU0jNTx0H8rBSl7y/HajDsIGGS46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8bhlHAU1jdPx0H8rBSl7yvHajDwIF2S46+mjUhEJSqPg8Q==",
    )
  }, [])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false)
            if (audioRef.current) {
              audioRef.current.play().catch((error) => {
                console.error("Audio playback failed:", error)
              })
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, timeLeft])

  const startTimer = () => {
    const totalSeconds = minutes * 60 + seconds
    if (totalSeconds > 0) {
      setTimeLeft(totalSeconds)
      setIsRunning(true)
    }
  }

  const setPresetTime = (presetMinutes: number) => {
    if (!isRunning) {
      setMinutes(presetMinutes)
      setSeconds(0)
      setTimeLeft(0)
    }
  }

  const pauseTimer = () => {
    setIsRunning(false)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(0)
    setMinutes(0)
    setSeconds(0)
  }

  const displayMinutes = Math.floor(timeLeft / 60)
  const displaySeconds = timeLeft % 60

  return (
    <Card>
      <CardHeader>
        <CardTitle>カウントダウンタイマー</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">クイック設定</label>
          <div className="grid grid-cols-4 gap-2">
            <Button variant="outline" onClick={() => setPresetTime(5)} disabled={isRunning} className="bg-transparent">
              5分
            </Button>
            <Button variant="outline" onClick={() => setPresetTime(10)} disabled={isRunning} className="bg-transparent">
              10分
            </Button>
            <Button variant="outline" onClick={() => setPresetTime(20)} disabled={isRunning} className="bg-transparent">
              20分
            </Button>
            <Button variant="outline" onClick={() => setPresetTime(30)} disabled={isRunning} className="bg-transparent">
              30分
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">分</label>
            <Input
              type="number"
              min="0"
              max="99"
              value={minutes}
              onChange={(e) => setMinutes(Math.max(0, Number.parseInt(e.target.value) || 0))}
              className="w-24 text-center text-lg"
              disabled={isRunning}
            />
          </div>
          <span className="text-2xl font-bold text-muted-foreground">:</span>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">秒</label>
            <Input
              type="number"
              min="0"
              max="59"
              value={seconds}
              onChange={(e) => setSeconds(Math.max(0, Math.min(59, Number.parseInt(e.target.value) || 0)))}
              className="w-24 text-center text-lg"
              disabled={isRunning}
            />
          </div>
        </div>

        <div className="text-center">
          <div className="text-6xl font-bold text-primary">
            {timeLeft > 0
              ? `${String(displayMinutes).padStart(2, "0")}:${String(displaySeconds).padStart(2, "0")}`
              : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`}
          </div>
          {timeLeft === 0 && isRunning === false && (minutes > 0 || seconds > 0) && (
            <div className="mt-2 text-lg font-medium text-primary">時間を設定してください</div>
          )}
        </div>

        <div className="flex justify-center gap-2">
          {!isRunning ? (
            <Button onClick={startTimer} size="lg" className="gap-2">
              <Play className="size-4" />
              開始
            </Button>
          ) : (
            <Button onClick={pauseTimer} variant="secondary" size="lg" className="gap-2">
              <Pause className="size-4" />
              一時停止
            </Button>
          )}
          <Button onClick={resetTimer} variant="outline" size="lg" className="gap-2 bg-transparent">
            <RotateCcw className="size-4" />
            リセット
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
