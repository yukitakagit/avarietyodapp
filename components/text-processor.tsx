"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Copy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function TextProcessor() {
  const [inputText, setInputText] = useState("")
  const [outputText, setOutputText] = useState("")
  const [passwordLength, setPasswordLength] = useState(16)
  const { toast } = useToast()

  const toUpperCase = () => {
    setOutputText(inputText.toUpperCase())
  }

  const toLowerCase = () => {
    setOutputText(inputText.toLowerCase())
  }

  const toFullWidth = () => {
    const fullWidth = inputText.replace(/[A-Za-z0-9!-~]/g, (char) => {
      return String.fromCharCode(char.charCodeAt(0) + 0xfee0)
    })
    setOutputText(fullWidth)
  }

  const toHalfWidth = () => {
    const halfWidth = inputText.replace(/[Ā-ž]/g, (char) => {
      return String.fromCharCode(char.charCodeAt(0) - 0xfee0)
    })
    setOutputText(halfWidth)
  }

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
    let password = ""
    for (let i = 0; i < passwordLength; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setOutputText(password)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(outputText)
      toast({
        title: "コピーしました",
        description: "テキストをクリップボードにコピーしました",
      })
    } catch (error) {
      toast({
        title: "エラー",
        description: "コピーに失敗しました",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>テキスト変換</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="input">入力テキスト</Label>
            <Textarea
              id="input"
              placeholder="変換するテキストを入力してください"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Button onClick={toUpperCase} variant="outline" className="w-full bg-transparent">
              大文字
            </Button>
            <Button onClick={toLowerCase} variant="outline" className="w-full bg-transparent">
              小文字
            </Button>
            <Button onClick={toFullWidth} variant="outline" className="w-full bg-transparent">
              全角
            </Button>
            <Button onClick={toHalfWidth} variant="outline" className="w-full bg-transparent">
              半角
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="output">出力テキスト</Label>
              {outputText && (
                <Button onClick={copyToClipboard} variant="ghost" size="sm" className="gap-2">
                  <Copy className="size-4" />
                  コピー
                </Button>
              )}
            </div>
            <Textarea
              id="output"
              value={outputText}
              readOnly
              rows={4}
              className="resize-none"
              placeholder="変換結果がここに表示されます"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>パスワード生成</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="length">パスワード長</Label>
            <div className="flex gap-4">
              <Input
                id="length"
                type="number"
                min="8"
                max="64"
                value={passwordLength}
                onChange={(e) => setPasswordLength(Math.max(8, Math.min(64, Number.parseInt(e.target.value) || 8)))}
                className="w-32"
              />
              <Button onClick={generatePassword} className="flex-1">
                パスワード生成
              </Button>
            </div>
          </div>

          {outputText && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>生成されたパスワード</Label>
                <Button onClick={copyToClipboard} variant="ghost" size="sm" className="gap-2">
                  <Copy className="size-4" />
                  コピー
                </Button>
              </div>
              <div className="rounded-lg bg-muted p-4 font-mono text-sm break-all">{outputText}</div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
