import { useState } from 'react'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Card } from '@/components/Card'
import { Modal } from '@/components/Modal'
import { Toast } from '@/components/Toast'

type ToastState = {
    message: string
    type: 'success' | 'error' | 'info'
} | null

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [toast, setToast] = useState<ToastState>(null)

    return (
        <div className="flex flex-col gap-4 items-center justify-center min-h-screen bg-gray-900 p-8">
            <Card className="w-80">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Увійти</h2>
                <div className="flex flex-col gap-4">
                    <Input label="Email" placeholder="you@example.com" />
                    <Input label="Password" placeholder="••••••••" />
                    <Button
                        variant="primary"
                        className="w-full"
                        onClick={() => setToast({ message: 'Успішно збережено!', type: 'success' })}
                    >
                        Увійти
                    </Button>
                    <Button
                        variant="secondary"
                        className="w-full"
                        onClick={() => setToast({ message: 'Щось пішло не так', type: 'error' })}
                    >
                        Симулювати помилку
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={() => setIsModalOpen(true)}>
                        Відкрити модалку
                    </Button>
                </div>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Це модальне вікно"
            >
                <p className="text-gray-600">Закрий мене кліком поза вікном або кнопкою ESC</p>
            </Modal>

            {toast && (
                <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
            )}
        </div>
    )
}

export default App
